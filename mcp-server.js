#!/usr/bin/env node

import fs from 'fs';
import http from 'http';
import path from 'path';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListPromptsRequestSchema,
  GetPromptRequestSchema,
  ErrorCode,
  McpError
} from '@modelcontextprotocol/sdk/types.js';
import { ethers } from 'ethers';
import { createCanvas, loadImage } from 'canvas';
import QRCode from 'qrcode';
import fetch from 'node-fetch';

const METADATA_STANDARDS = {
  ethereum: {
    name: 'Ethereum',
    chainId: 1,
    explorer: 'https://etherscan.io',
    blockscoutApi: 'https://eth.blockscout.com/api/v2',
    rpcUrls: [
      'https://ethereum-rpc.publicnode.com',
      'https://eth.llamarpc.com',
      'https://cloudflare-eth.com',
      'https://1rpc.io/eth'
    ]
  },
  polygon: {
    name: 'Polygon',
    chainId: 137,
    explorer: 'https://polygonscan.com',
    blockscoutApi: 'https://polygon.blockscout.com/api/v2',
    rpcUrls: [
      'https://polygon-bor-rpc.publicnode.com',
      'https://polygon.llamarpc.com',
      'https://polygon-rpc.com',
      'https://rpc.ankr.com/polygon',
      'https://1rpc.io/matic'
    ]
  },
  base: {
    name: 'Base',
    chainId: 8453,
    explorer: 'https://basescan.org',
    blockscoutApi: 'https://base.blockscout.com/api/v2',
    rpcUrls: [
      'https://base-rpc.publicnode.com',
      'https://mainnet.base.org',
      'https://1rpc.io/base'
    ]
  },
  arbitrum: {
    name: 'Arbitrum',
    chainId: 42161,
    explorer: 'https://arbiscan.io',
    blockscoutApi: 'https://arbitrum.blockscout.com/api/v2',
    rpcUrls: [
      'https://arbitrum-one-rpc.publicnode.com',
      'https://arb1.arbitrum.io/rpc'
    ]
  },
  optimism: {
    name: 'Optimism',
    chainId: 10,
    explorer: 'https://optimistic.etherscan.io',
    blockscoutApi: 'https://optimism.blockscout.com/api/v2',
    rpcUrls: [
      'https://optimism-rpc.publicnode.com',
      'https://mainnet.optimism.io'
    ]
  }
};

const IPFS_GATEWAYS = [
  'https://gateway.pinata.cloud/ipfs/',
  'https://nftstorage.link/ipfs/',
  'https://ipfs.io/ipfs/',
  'https://dweb.link/ipfs/'
];

const CRYPTOPUNKS_CONTRACT = '0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb';
const CRYPTOPUNKS_DATA_CONTRACT = '0x16F5A35647D6F03D5D3da7b35409D65ba03aF3B2';

const FRAME_COLORS = {
  'wood-black': '#2c2c2c',
  'wood-walnut': '#5c4033',
  'wood-oak': '#b8986e',
  'metal-gold': '#ffd700',
  'metal-silver': '#c0c0c0',
  'metal-bronze': '#cd7f32',
  'metal-black': '#3c3c3c'
};

const ADDRESS_RE = /^0x[a-fA-F0-9]{40}$/;
const TOKEN_ID_RE = /^\d{1,78}$/;
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function normalizeMediaUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (trimmed.startsWith('ipfs://')) {
    return `${IPFS_GATEWAYS[0]}${trimmed.replace(/^ipfs:\/\/(ipfs\/)?/, '')}`;
  }
  const publicIpfsMatch = trimmed.match(/^https?:\/\/(?:dweb\.link|ipfs\.io|cloudflare-ipfs\.com)\/ipfs\/(.+)$/i);
  if (publicIpfsMatch) {
    return `${IPFS_GATEWAYS[0]}${publicIpfsMatch[1]}`;
  }
  if (trimmed.startsWith('ar://')) {
    return `https://arweave.net/${trimmed.slice(5)}`;
  }
  const rawSvgDataMatch = trimmed.match(/^data:image\/svg\+xml(?:;utf8|;charset=utf-8)?,(<svg[\s\S]*)$/i);
  if (rawSvgDataMatch || trimmed.startsWith('<svg')) {
    let svgMarkup = rawSvgDataMatch ? rawSvgDataMatch[1] : trimmed;
    if (!/\bwidth\s*=/i.test(svgMarkup) && /\bviewBox\s*=/i.test(svgMarkup)) {
      svgMarkup = svgMarkup.replace(/<svg\b/i, '<svg width="1024" height="1024"');
    }
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
  }
  return trimmed;
}

function extractIpfsPath(url) {
  if (!url) return null;
  if (url.startsWith('ipfs://')) return url.replace(/^ipfs:\/\/(ipfs\/)?/, '');
  const match = url.match(/\/ipfs\/(.+)$/);
  return match ? match[1] : null;
}

function resolveSafeOutputPath(outputPath) {
  const baseDir = path.resolve(process.env.MCP_OUTPUT_DIR || process.cwd());
  const resolved = path.resolve(baseDir, outputPath);
  const rel = path.relative(baseDir, resolved);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error(`outputPath must stay inside ${baseDir} (set MCP_OUTPUT_DIR to allow another directory).`);
  }
  if (path.extname(resolved).toLowerCase() !== '.png') {
    throw new Error('outputPath must end with .png');
  }
  return resolved;
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16)
  ];
}

function blendHex(hex, targetHex, ratio) {
  const [r1, g1, b1] = hexToRgb(hex);
  const [r2, g2, b2] = hexToRgb(targetHex);
  return rgbToHex(
    r1 + (r2 - r1) * ratio,
    g1 + (g2 - g1) * ratio,
    b1 + (b2 - b1) * ratio
  );
}

function extractPaletteFromImage(img) {
  const canvas = createCanvas(64, 64);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, 64, 64);
  const { data } = ctx.getImageData(0, 0, 64, 64);

  const buckets = new Map();
  let lumSum = 0;
  let warmSum = 0;
  let count = 0;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    lumSum += (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    warmSum += (r - b) / 255;
    count++;

    const key = `${Math.round(r / 24) * 24},${Math.round(g / 24) * 24},${Math.round(b / 24) * 24}`;
    const prev = buckets.get(key) || { count: 0, rSum: 0, gSum: 0, bSum: 0 };
    prev.count++;
    prev.rSum += r;
    prev.gSum += g;
    prev.bSum += b;
    buckets.set(key, prev);
  }

  const sorted = [...buckets.values()]
    .map(b => ({
      count: b.count,
      r: b.rSum / b.count,
      g: b.gSum / b.count,
      b: b.bSum / b.count,
      sat: Math.max(b.rSum, b.gSum, b.bSum) / b.count - Math.min(b.rSum, b.gSum, b.bSum) / b.count
    }))
    .sort((a, b) => b.count - a.count);

  const distinct = [];
  for (const c of sorted) {
    if (!distinct.some(d => Math.hypot(d.r - c.r, d.g - c.g, d.b - c.b) < 48)) {
      distinct.push(c);
    }
    if (distinct.length >= 5) break;
  }

  const vivid = [...distinct].sort((a, b) => b.sat - a.sat);
  const palette = distinct.map(c => rgbToHex(c.r, c.g, c.b));
  const dominant = palette[0] || '#2c2c2c';
  const accent = vivid[0] ? rgbToHex(vivid[0].r, vivid[0].g, vivid[0].b) : '#ffd700';
  const isDark = count > 0 ? (lumSum / count) < 0.45 : false;
  const isWarm = count > 0 ? (warmSum / count) >= 0 : true;

  return { palette, dominant, accent, isDark, isWarm };
}

async function fetchJsonWithIpfsFallback(uri) {
  if (uri.startsWith('data:')) {
    const commaIdx = uri.indexOf(',');
    if (commaIdx === -1) throw new Error('Malformed data URI');
    const header = uri.slice(0, commaIdx);
    const payload = uri.slice(commaIdx + 1);
    const text = header.includes(';base64')
      ? Buffer.from(payload, 'base64').toString('utf8')
      : decodeURIComponent(payload);
    return JSON.parse(text);
  }

  const ipfsPath = extractIpfsPath(uri);
  const urls = ipfsPath ? IPFS_GATEWAYS.map(gw => `${gw}${ipfsPath}`) : [normalizeMediaUrl(uri)];
  let lastErr;
  for (const url of urls) {
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return await resp.json();
    } catch (err) {
      lastErr = err;
    }
  }
  throw new Error(`Failed to fetch metadata JSON: ${lastErr?.message || 'Unknown error'}`);
}

class NFTFrameServer {
  constructor() {
    this.server = new Server(
      {
        name: 'nft-frame-studio',
        version: '1.2.0',
      },
      {
        capabilities: {
          tools: {},
          prompts: {},
        },
      }
    );

    this.setupHandlers();
    this.server.onerror = (error) => console.error('[MCP Error]', error);
    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  getToolDefinitions() {
    return [
      {
        name: 'fetch_nft_metadata',
        description: 'Fetch NFT metadata (ERC-721, ERC-1155, CryptoPunks, data URIs, IPFS/Arweave) on Ethereum, Polygon, Base, Arbitrum, or Optimism.',
        inputSchema: {
          type: 'object',
          properties: {
            contractAddress: { type: 'string', description: 'The NFT contract address (0x...)', pattern: '^0x[a-fA-F0-9]{40}$' },
            tokenId: { type: 'string', description: 'The decimal token ID of the NFT' },
            network: { type: 'string', enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'], default: 'ethereum' }
          },
          required: ['contractAddress', 'tokenId']
        }
      },
      {
        name: 'list_wallet_nfts',
        description: 'List ERC-721 and ERC-1155 NFTs owned by a wallet address across Ethereum, Polygon, Base, Arbitrum, or Optimism via public Blockscout APIs.',
        inputSchema: {
          type: 'object',
          properties: {
            walletAddress: { type: 'string', description: 'The wallet address (0x...)', pattern: '^0x[a-fA-F0-9]{40}$' },
            network: { type: 'string', enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'], default: 'ethereum' },
            limit: { type: 'number', description: 'Maximum NFTs to return (1-50)', default: 20, minimum: 1, maximum: 50 }
          },
          required: ['walletAddress']
        }
      },
      {
        name: 'suggest_frame_styles',
        description: 'Analyze an NFT artwork\'s dominant color palette and recommend 3 tailored frame, mat, and QR border presets ready to pass to generate_nft_frame.',
        inputSchema: {
          type: 'object',
          properties: {
            contractAddress: { type: 'string', description: 'The NFT contract address (0x...)', pattern: '^0x[a-fA-F0-9]{40}$' },
            tokenId: { type: 'string', description: 'The decimal token ID' },
            network: { type: 'string', enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'], default: 'ethereum' }
          },
          required: ['contractAddress', 'tokenId']
        }
      },
      {
        name: 'generate_nft_frame',
        description: 'Generate a custom print-ready PNG frame for an NFT with QR code. Saves to a safe .png path under MCP_OUTPUT_DIR (or cwd), or returns a native MCP image block.',
        inputSchema: {
          type: 'object',
          properties: {
            contractAddress: { type: 'string', pattern: '^0x[a-fA-F0-9]{40}$' },
            tokenId: { type: 'string' },
            network: { type: 'string', enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'], default: 'ethereum' },
            printWidth: { type: 'number', default: 16, minimum: 4, maximum: 40 },
            printHeight: { type: 'number', default: 20, minimum: 4, maximum: 40 },
            borderSize: { type: 'number', default: 2, minimum: 0.5, maximum: 4 },
            frameMaterial: {
              type: 'string',
              enum: ['wood-black', 'wood-walnut', 'wood-oak', 'metal-gold', 'metal-silver', 'metal-bronze', 'metal-black', 'match-mat'],
              default: 'metal-gold'
            },
            matColor: { type: 'string', description: 'Mat board hex color (#RRGGBB)', default: '#ffffff' },
            qrPosition: { type: 'string', enum: ['bottom-left', 'bottom-center', 'bottom-right'], default: 'bottom-center' },
            qrSize: { type: 'string', enum: ['small', 'medium', 'large'], default: 'medium' },
            qrBorderColor: { type: 'string', description: 'QR border hex color (#RRGGBB) or "match-mat"', default: '#ffd700' },
            qrBorderWidth: { type: 'number', default: 0.1, minimum: 0.05, maximum: 0.2 },
            dpi: { type: 'number', enum: [150, 300], default: 300 },
            outputPath: { type: 'string', description: 'Optional .png file path inside MCP_OUTPUT_DIR (defaults to cwd). Omit to receive a native MCP image block.' }
          },
          required: ['contractAddress', 'tokenId']
        }
      },
      {
        name: 'list_popular_nfts',
        description: 'Get a list of popular verified NFT collections and contract addresses across Ethereum, Base, and Polygon.',
        inputSchema: {
          type: 'object',
          properties: {
            network: {
              type: 'string',
              enum: ['all', 'ethereum', 'base', 'polygon'],
              default: 'all',
              description: 'Optional blockchain filter (defaults to all)'
            }
          }
        }
      },
      {
        name: 'validate_nft_contract',
        description: 'Validate if a contract address supports ERC-721, ERC-1155, or CryptoPunks.',
        inputSchema: {
          type: 'object',
          properties: {
            contractAddress: { type: 'string', pattern: '^0x[a-fA-F0-9]{40}$' },
            network: { type: 'string', enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'], default: 'ethereum' }
          },
          required: ['contractAddress']
        }
      }
    ];
  }

  getPromptDefinitions() {
    return [
      {
        name: 'style_nft_frame',
        description: 'Analyze an NFT\'s colors and generate a tailored print-ready framed PNG.',
        arguments: [
          { name: 'contractAddress', description: 'NFT contract address (0x...)', required: true },
          { name: 'tokenId', description: 'NFT token ID', required: true },
          { name: 'network', description: 'ethereum, polygon, base, arbitrum, or optimism', required: false }
        ]
      },
      {
        name: 'wallet_gallery_wall',
        description: 'Browse a wallet\'s NFTs and propose a cohesive multi-frame print set.',
        arguments: [
          { name: 'walletAddress', description: 'Wallet address (0x...)', required: true },
          { name: 'network', description: 'Blockchain network (default ethereum)', required: false }
        ]
      }
    ];
  }

  getPromptResult(name, args = {}) {
    if (name === 'style_nft_frame') {
      const net = args.network || 'ethereum';
      return {
        description: 'Analyze NFT artwork palette and generate a framed print',
        messages: [{
          role: 'user',
          content: {
            type: 'text',
            text: `1. Call suggest_frame_styles for contract ${args.contractAddress}, tokenId ${args.tokenId} on ${net}.\n2. Present the artwork's extracted color palette and the 3 recommended looks to the user.\n3. Ask which look and print size they prefer (or generate the top recommendation via generate_nft_frame).`
          }
        }]
      };
    }
    if (name === 'wallet_gallery_wall') {
      const net = args.network || 'ethereum';
      return {
        description: 'Curate a cohesive framed gallery wall from a wallet',
        messages: [{
          role: 'user',
          content: {
            type: 'text',
            text: `1. Call list_wallet_nfts for wallet ${args.walletAddress} on ${net}.\n2. Recommend 3 NFTs that pair well visually as a gallery wall triptych.\n3. Use suggest_frame_styles on the chosen pieces so they share a cohesive frame material and mat palette.`
          }
        }]
      };
    }
    throw new McpError(ErrorCode.InvalidParams, `Unknown prompt: ${name}`);
  }

  async executeTool(name, args = {}) {
    switch (name) {
      case 'fetch_nft_metadata':
        return await this.fetchNFTMetadata(args);
      case 'list_wallet_nfts':
        return await this.listWalletNFTs(args);
      case 'suggest_frame_styles':
        return await this.suggestFrameStyles(args);
      case 'generate_nft_frame':
        return await this.generateNFTFrame(args);
      case 'list_popular_nfts':
        return this.listPopularNFTs(args);
      case 'validate_nft_contract':
        return await this.validateNFTContract(args);
      default:
        throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${name}`);
    }
  }

  setupHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: this.getToolDefinitions()
    }));

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      try {
        return await this.executeTool(request.params.name, request.params.arguments);
      } catch (error) {
        if (error instanceof McpError) throw error;
        throw new McpError(ErrorCode.InternalError, `Tool execution failed: ${error.message}`);
      }
    });

    this.server.setRequestHandler(ListPromptsRequestSchema, async () => ({
      prompts: this.getPromptDefinitions()
    }));

    this.server.setRequestHandler(GetPromptRequestSchema, async (request) => {
      return this.getPromptResult(request.params.name, request.params.arguments);
    });
  }

  async resolveNFTMetadata(contractAddress, tokenId, network = 'ethereum') {
    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig) throw new Error(`Unsupported network: ${network}`);
    if (!ADDRESS_RE.test(contractAddress)) throw new Error('Invalid contract address format');
    if (!TOKEN_ID_RE.test(String(tokenId))) throw new Error('Invalid token ID format');

    const tokenIdStr = String(tokenId);

    if (network === 'ethereum' && contractAddress.toLowerCase() === CRYPTOPUNKS_CONTRACT) {
      const punkId = parseInt(tokenIdStr, 10);
      if (punkId < 0 || punkId > 9999) throw new Error('CryptoPunk ID must be 0-9999');
      const abi = [
        'function punkImageSvg(uint16 index) view returns (string)',
        'function punkAttributes(uint16 index) view returns (string)'
      ];
      for (const rpcUrl of netConfig.rpcUrls) {
        try {
          const provider = new ethers.JsonRpcProvider(rpcUrl);
          const dataContract = new ethers.Contract(CRYPTOPUNKS_DATA_CONTRACT, abi, provider);
          const [svgUri, attrs] = await Promise.all([
            dataContract.punkImageSvg(punkId),
            dataContract.punkAttributes(punkId).catch(() => '')
          ]);
          return {
            name: `CryptoPunk #${punkId}`,
            description: attrs || 'On-chain CryptoPunk',
            image: normalizeMediaUrl(svgUri),
            contractAddress,
            tokenId: tokenIdStr,
            network,
            standard: 'CryptoPunks'
          };
        } catch (err) {
          console.error(`CryptoPunks RPC failed (${rpcUrl}):`, err.message);
        }
      }
      throw new Error('Failed to fetch CryptoPunk on-chain data from all RPC endpoints');
    }

    const erc721Abi = ['function tokenURI(uint256 tokenId) view returns (string)'];
    const erc1155Abi = ['function uri(uint256 id) view returns (string)'];

    let tokenURI;
    let standard = 'ERC-721';
    let lastError;

    for (const rpcUrl of netConfig.rpcUrls) {
      try {
        const provider = new ethers.JsonRpcProvider(rpcUrl);
        try {
          const c721 = new ethers.Contract(contractAddress, erc721Abi, provider);
          tokenURI = await c721.tokenURI(tokenIdStr);
          if (tokenURI) break;
        } catch (err) {
          lastError = err;
        }

        try {
          const c1155 = new ethers.Contract(contractAddress, erc1155Abi, provider);
          const rawUri = await c1155.uri(tokenIdStr);
          if (rawUri) {
            const hexId = BigInt(tokenIdStr).toString(16).padStart(64, '0');
            tokenURI = rawUri.replace(/\{id\}/gi, hexId);
            standard = 'ERC-1155';
            break;
          }
        } catch (err) {
          lastError = err;
        }
      } catch (err) {
        lastError = err;
        console.error(`RPC failed (${rpcUrl}):`, err.message);
      }
    }

    if (!tokenURI) {
      throw new Error(`Failed to resolve tokenURI/uri on ${netConfig.name}: ${lastError?.message || 'Unknown error'}`);
    }

    const metadata = await fetchJsonWithIpfsFallback(tokenURI);
    const imageUrl = normalizeMediaUrl(metadata.image || metadata.image_url || metadata.image_data || '');
    if (!imageUrl) throw new Error('No image found in NFT metadata');

    return {
      name: metadata.name || `NFT #${tokenIdStr}`,
      description: metadata.description || '',
      image: imageUrl,
      contractAddress,
      tokenId: tokenIdStr,
      network,
      standard,
      attributes: metadata.attributes || []
    };
  }

  async fetchNFTMetadata(args) {
    const { contractAddress, tokenId, network = 'ethereum' } = args;
    try {
      const data = await this.resolveNFTMetadata(contractAddress, tokenId, network);
      return {
        content: [{ type: 'text', text: JSON.stringify({ success: true, data }, null, 2) }]
      };
    } catch (error) {
      return {
        content: [{ type: 'text', text: JSON.stringify({ success: false, error: error.message }, null, 2) }],
        isError: true
      };
    }
  }

  async listWalletNFTs(args) {
    const { walletAddress, network = 'ethereum', limit = 20 } = args;
    try {
      const netConfig = METADATA_STANDARDS[network];
      if (!netConfig) throw new Error(`Unsupported network: ${network}`);
      if (!ADDRESS_RE.test(walletAddress)) throw new Error('Invalid wallet address format');

      const maxItems = Math.min(50, Math.max(1, Number(limit) || 20));
      const url = `${netConfig.blockscoutApi}/addresses/${encodeURIComponent(walletAddress)}/nft?type=ERC-721,ERC-1155`;
      const resp = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!resp.ok) throw new Error(`Blockscout API returned HTTP ${resp.status}`);

      const json = await resp.json();
      const items = (Array.isArray(json.items) ? json.items : []).slice(0, maxItems).map(item => ({
        name: item.metadata?.name || item.token?.name || 'Unnamed NFT',
        collection: item.token?.name || 'Unknown Collection',
        contractAddress: item.token?.address_hash || item.token?.address || '',
        tokenId: String(item.id || ''),
        standard: item.token_type || 'ERC-721',
        image: normalizeMediaUrl(item.image_url || item.metadata?.image || '')
      }));

      return {
        content: [{
          type: 'text',
          text: JSON.stringify({ success: true, network, walletAddress, count: items.length, nfts: items }, null, 2)
        }]
      };
    } catch (error) {
      return {
        content: [{ type: 'text', text: JSON.stringify({ success: false, error: error.message }, null, 2) }],
        isError: true
      };
    }
  }

  async suggestFrameStyles(args) {
    const { contractAddress, tokenId, network = 'ethereum' } = args;
    try {
      const nftData = await this.resolveNFTMetadata(contractAddress, tokenId, network);
      const img = await loadImage(nftData.image);
      const analysis = extractPaletteFromImage(img);

      const softTintedMat = analysis.isDark
        ? blendHex(analysis.dominant, '#111827', 0.55)
        : blendHex(analysis.dominant, '#ffffff', 0.78);
      const complementFrame = analysis.isWarm
        ? (analysis.isDark ? 'metal-gold' : 'wood-walnut')
        : (analysis.isDark ? 'metal-silver' : 'metal-black');

      const suggestions = [
        {
          name: 'Gallery Harmony',
          description: `${analysis.isWarm ? 'Warm' : 'Cool'} archival pairing with artwork-accent QR border`,
          params: {
            contractAddress, tokenId: String(tokenId), network,
            frameMaterial: complementFrame,
            matColor: analysis.isWarm ? '#f5f5dc' : '#ffffff',
            qrBorderColor: analysis.accent,
            borderSize: 2,
            qrBorderWidth: 0.1
          }
        },
        {
          name: 'Artwork Color-Match',
          description: `Custom tinted mat (${softTintedMat}) pulled directly from the NFT palette`,
          params: {
            contractAddress, tokenId: String(tokenId), network,
            frameMaterial: analysis.isDark ? 'metal-gold' : 'wood-black',
            matColor: softTintedMat,
            qrBorderColor: analysis.accent,
            borderSize: 2,
            qrBorderWidth: 0.15
          }
        },
        {
          name: 'High-Contrast Museum',
          description: analysis.isDark ? 'Crisp archival white mat makes dark art pop' : 'Deep charcoal mat creates dramatic museum contrast',
          params: {
            contractAddress, tokenId: String(tokenId), network,
            frameMaterial: analysis.isDark ? 'metal-black' : 'metal-gold',
            matColor: analysis.isDark ? '#ffffff' : '#2c2c2c',
            qrBorderColor: analysis.isDark ? '#000000' : '#ffd700',
            borderSize: 2,
            qrBorderWidth: 0.1
          }
        }
      ];

      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            success: true,
            nft: { name: nftData.name, contractAddress, tokenId: String(tokenId), network },
            analysis,
            suggestions
          }, null, 2)
        }]
      };
    } catch (error) {
      return {
        content: [{ type: 'text', text: JSON.stringify({ success: false, error: error.message }, null, 2) }],
        isError: true
      };
    }
  }

  async generateNFTFrame(args) {
    const {
      contractAddress,
      tokenId,
      network = 'ethereum',
      printWidth = 16,
      printHeight = 20,
      borderSize = 2,
      frameMaterial = 'metal-gold',
      matColor = '#ffffff',
      qrPosition = 'bottom-center',
      qrSize = 'medium',
      qrBorderColor = '#ffd700',
      qrBorderWidth = 0.1,
      dpi = 300,
      outputPath
    } = args;

    try {
      const safeMatColor = HEX_COLOR_RE.test(matColor) ? matColor : '#ffffff';
      const safeQrBorderColor = qrBorderColor === 'match-mat'
        ? safeMatColor
        : (HEX_COLOR_RE.test(qrBorderColor) ? qrBorderColor : '#ffd700');
      const safeDpi = dpi === 150 ? 150 : 300;
      const resolvedOut = outputPath ? resolveSafeOutputPath(outputPath) : null;

      const nftData = await this.resolveNFTMetadata(contractAddress, tokenId, network);

      const canvasWidth = Math.round(printWidth * safeDpi);
      const canvasHeight = Math.round(printHeight * safeDpi);
      const minDim = Math.min(canvasWidth, canvasHeight);
      const borderPixels = Math.min(borderSize * safeDpi, minDim * 0.22);

      const canvas = createCanvas(canvasWidth, canvasHeight);
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = frameMaterial === 'match-mat'
        ? safeMatColor
        : (FRAME_COLORS[frameMaterial] || '#ffd700');
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      const matteOffset = borderPixels * 0.2;
      ctx.fillStyle = safeMatColor;
      ctx.fillRect(matteOffset, matteOffset, canvasWidth - matteOffset * 2, canvasHeight - matteOffset * 2);

      const img = await loadImage(nftData.image);
      const qrReservedHeight = minDim * 0.26;
      const imageAreaWidth = Math.max(1, canvasWidth - borderPixels * 2);
      const imageAreaHeight = Math.max(1, canvasHeight - borderPixels * 2 - qrReservedHeight);

      const imgAspect = img.width / img.height;
      const areaAspect = imageAreaWidth / imageAreaHeight;

      let drawWidth, drawHeight, drawX, drawY;
      if (imgAspect > areaAspect) {
        drawWidth = imageAreaWidth;
        drawHeight = imageAreaWidth / imgAspect;
        drawX = borderPixels;
        drawY = borderPixels + (imageAreaHeight - drawHeight) / 2;
      } else {
        drawHeight = imageAreaHeight;
        drawWidth = imageAreaHeight * imgAspect;
        drawX = borderPixels + (imageAreaWidth - drawWidth) / 2;
        drawY = borderPixels;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

      const explorer = METADATA_STANDARDS[network].explorer;
      const qrUrl = `${explorer}/token/${encodeURIComponent(contractAddress)}?a=${encodeURIComponent(tokenId)}`;

      const qrSizes = { small: minDim * 0.10, medium: minDim * 0.15, large: minDim * 0.20 };
      const qrPixelSize = Math.max(32, Math.round(qrSizes[qrSize] || qrSizes.medium));

      const qrDataUrl = await QRCode.toDataURL(qrUrl, {
        width: qrPixelSize,
        margin: 1,
        errorCorrectionLevel: 'M',
        color: { dark: '#000000', light: '#ffffff' }
      });
      const qrImg = await loadImage(qrDataUrl);

      const qrZoneTop = canvasHeight - borderPixels - qrReservedHeight;
      const qrZoneBottom = canvasHeight - borderPixels;
      const qrY = (qrZoneTop + qrZoneBottom) / 2 - qrPixelSize / 2;
      const sideMargin = Math.max(borderPixels, minDim * 0.05);

      let qrX;
      switch (qrPosition) {
        case 'bottom-left': qrX = sideMargin; break;
        case 'bottom-right': qrX = canvasWidth - qrPixelSize - sideMargin; break;
        case 'bottom-center':
        default: qrX = (canvasWidth - qrPixelSize) / 2; break;
      }

      const qrBorderPx = qrPixelSize * Math.min(0.2, Math.max(0.05, qrBorderWidth));
      ctx.fillStyle = safeQrBorderColor;
      ctx.fillRect(qrX - qrBorderPx, qrY - qrBorderPx, qrPixelSize + qrBorderPx * 2, qrPixelSize + qrBorderPx * 2);
      ctx.drawImage(qrImg, qrX, qrY, qrPixelSize, qrPixelSize);

      const buffer = canvas.toBuffer('image/png');

      if (resolvedOut) {
        fs.mkdirSync(path.dirname(resolvedOut), { recursive: true });
        fs.writeFileSync(resolvedOut, buffer);

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              success: true,
              message: `Frame generated and saved to ${resolvedOut}`,
              dimensions: `${printWidth}" × ${printHeight}"`,
              pixels: `${canvasWidth} × ${canvasHeight}`,
              resolution: `${safeDpi} DPI`,
              filePath: resolvedOut
            }, null, 2)
          }]
        };
      }

      return {
        content: [
          { type: 'image', data: buffer.toString('base64'), mimeType: 'image/png' },
          {
            type: 'text',
            text: JSON.stringify({
              success: true,
              message: 'Frame generated successfully',
              dimensions: `${printWidth}" × ${printHeight}"`,
              pixels: `${canvasWidth} × ${canvasHeight}`,
              resolution: `${safeDpi} DPI`,
              byteLength: buffer.length
            }, null, 2)
          }
        ]
      };
    } catch (error) {
      return {
        content: [{ type: 'text', text: JSON.stringify({ success: false, error: error.message }, null, 2) }],
        isError: true
      };
    }
  }

  listPopularNFTs(args = {}) {
    const popularNFTs = [
      { name: 'Bored Ape Yacht Club', contract: '0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D', network: 'ethereum', sampleTokenId: '8817' },
      { name: 'CryptoPunks', contract: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB', network: 'ethereum', sampleTokenId: '5822' },
      { name: 'Mutant Ape Yacht Club', contract: '0x60E4d786628Fea6478F785A6d7e704777c86a7c6', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Azuki', contract: '0xED5AF388653567Af2F388E6224dC7C4b3241C544', network: 'ethereum', sampleTokenId: '9605' },
      { name: 'Azuki Elementals', contract: '0xB6a37b5d14D502c3Ab0Ae6f3a0E058BC9517786e', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Doodles', contract: '0x8a90CAb2b38dba80c64b7734e58Ee1dB38B8992e', network: 'ethereum', sampleTokenId: '6914' },
      { name: 'Clone X', contract: '0x49cF6f5d44E70224e2E23fDcdd2C053F30aDA28B', network: 'ethereum', sampleTokenId: '4594' },
      { name: 'Moonbirds', contract: '0x23581767a106ae21c074b2276D25e5C3e136a68b', network: 'ethereum', sampleTokenId: '2642' },
      { name: 'Pudgy Penguins', contract: '0xBd3531dA5CF5857e7CfAA92426877b022e612cf8', network: 'ethereum', sampleTokenId: '6873' },
      { name: 'World of Women', contract: '0xe785E82358879F061BC3dcAC6f0444462D4b5330', network: 'ethereum', sampleTokenId: '5672' },
      { name: 'Cool Cats', contract: '0x1A92f7381B9F03921564a437210bB9396471050C', network: 'ethereum', sampleTokenId: '1490' },
      { name: 'VeeFriends', contract: '0xa3AEe8BcE55BEeA1951EF834B99f3Ac60d1ABeeB', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Meebits', contract: '0x7Bd29408f11D2bFC23c34f18275bBf23bB716Bc7', network: 'ethereum', sampleTokenId: '17522' },
      { name: 'The Sandbox LAND', contract: '0x50f5474724e0Ee42D9a4e711ccFB275809Fd6d4a', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Art Blocks Curated', contract: '0xa7d8d9ef8D8Ce8992Df33D8b8CF4Aebabd5bD270', network: 'ethereum', sampleTokenId: '78000313' },
      { name: 'Otherdeed for Otherside', contract: '0x34d85c9CDeB23FA97cb08333b511ac86E1C4E258', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Milady Maker', contract: '0x5Af0D9827E0c53E4799BB226655A1de152A425a5', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Lil Pudgys', contract: '0x524cAB2ec69124574082676e6F654a18df49A048', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Chromie Squiggle', contract: '0x059EDD72Cd353dF5106D2B9cC5ab83a52287aC3a', network: 'ethereum', sampleTokenId: '5952' },
      { name: 'BasePaint', contract: '0xba5e05cb26b78eda3a2f8e3b3814726305dcac83', network: 'base', sampleTokenId: '1' },
      { name: 'Based Fellas', contract: '0x217ec1ac929a17481446a76ff9b95b9a64f298cf', network: 'base', sampleTokenId: '8346' },
      { name: 'Courtyard.io', contract: '0x251BE3A17Af4892035C37ebf5890F4a4D889dcAD', network: 'polygon', sampleTokenId: '21018525411220619561976067813528342165685373565649984533022749630766403097008' }
    ];

    const filterNetwork = args?.network && args.network !== 'all' ? args.network : null;
    const filtered = filterNetwork
      ? popularNFTs.filter((c) => c.network === filterNetwork)
      : popularNFTs;

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          network: filterNetwork || 'all',
          count: filtered.length,
          collections: filtered,
          note: 'Verified multi-chain contract addresses synced with NFT Frame Studio'
        }, null, 2)
      }]
    };
  }

  async validateNFTContract(args) {
    const { contractAddress, network = 'ethereum' } = args;
    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig) {
      return {
        content: [{ type: 'text', text: JSON.stringify({ success: false, isValid: false, error: `Unsupported network: ${network}` }, null, 2) }],
        isError: true
      };
    }

    const abi = [
      'function supportsInterface(bytes4 interfaceId) view returns (bool)',
      'function name() view returns (string)',
      'function symbol() view returns (string)',
      'function totalSupply() view returns (uint256)'
    ];

    let lastError;
    for (const rpcUrl of netConfig.rpcUrls) {
      try {
        const provider = new ethers.JsonRpcProvider(rpcUrl);
        const contract = new ethers.Contract(contractAddress, abi, provider);

        const isERC721 = await contract.supportsInterface('0x80ac58cd').catch(() => false);
        const isERC1155 = await contract.supportsInterface('0xd9b67a26').catch(() => false);
        const isCryptoPunks = network === 'ethereum' && contractAddress.toLowerCase() === CRYPTOPUNKS_CONTRACT;

        const [name, symbol, totalSupply] = await Promise.all([
          contract.name().catch(() => null),
          contract.symbol().catch(() => null),
          contract.totalSupply().catch(() => null)
        ]);

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              success: true,
              isValid: Boolean(isERC721 || isERC1155 || isCryptoPunks),
              contractAddress,
              network,
              details: {
                isERC721: Boolean(isERC721),
                isERC1155: Boolean(isERC1155),
                isCryptoPunks,
                name: name || 'Unknown',
                symbol: symbol || 'Unknown',
                totalSupply: totalSupply !== null ? totalSupply.toString() : 'Unknown'
              }
            }, null, 2)
          }]
        };
      } catch (err) {
        lastError = err;
        console.error(`validateNFTContract RPC failed (${rpcUrl}):`, err.message);
      }
    }

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({ success: false, isValid: false, error: lastError?.message || 'All RPC endpoints failed' }, null, 2)
      }],
      isError: true
    };
  }

  async handleJsonRpc(payload) {
    const { id = null, method, params = {} } = payload || {};
    try {
      let result;
      switch (method) {
        case 'initialize':
          result = {
            protocolVersion: '2024-11-05',
            serverInfo: { name: 'nft-frame-studio', version: '1.2.0' },
            capabilities: { tools: {}, prompts: {} }
          };
          break;
        case 'notifications/initialized':
        case 'ping':
          result = {};
          break;
        case 'tools/list':
          result = { tools: this.getToolDefinitions() };
          break;
        case 'tools/call':
          result = await this.executeTool(params.name, params.arguments || {});
          break;
        case 'prompts/list':
          result = { prompts: this.getPromptDefinitions() };
          break;
        case 'prompts/get':
          result = this.getPromptResult(params.name, params.arguments || {});
          break;
        default:
          return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
      }
      return { jsonrpc: '2.0', id, result };
    } catch (error) {
      return { jsonrpc: '2.0', id, error: { code: -32603, message: error.message } };
    }
  }

  async runHttp(port = Number(process.env.PORT || process.env.MCP_PORT || 3001)) {
    const corsOrigin = process.env.MCP_CORS_ORIGIN || '*';
    const httpServer = http.createServer(async (req, res) => {
      res.setHeader('Access-Control-Allow-Origin', corsOrigin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id');

      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }

      if (req.method === 'GET' && req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          status: 'ok',
          server: 'nft-frame-studio',
          version: '1.2.0',
          transport: 'http-jsonrpc',
          tools: this.getToolDefinitions().map(t => t.name),
          prompts: this.getPromptDefinitions().map(p => p.name)
        }));
        return;
      }

      if (req.method === 'POST' && (req.url === '/mcp' || req.url === '/')) {
        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(body || '{}');
            const response = Array.isArray(parsed)
              ? await Promise.all(parsed.map(item => this.handleJsonRpc(item)))
              : await this.handleJsonRpc(parsed);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(response));
          } catch (err) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: `Parse error: ${err.message}` } }));
          }
        });
        return;
      }

      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Not found. Use GET /health or POST /mcp' }));
    });

    httpServer.listen(port, () => {
      console.error(`NFT Frame Studio MCP HTTP server listening on http://localhost:${port}/mcp`);
    });
  }

  async run() {
    const useHttp = process.argv.includes('--http') || process.env.MCP_TRANSPORT === 'http';
    if (useHttp) {
      await this.runHttp();
      return;
    }
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('NFT Frame Studio MCP server running on stdio');
  }
}

const server = new NFTFrameServer();
server.run().catch(console.error);
