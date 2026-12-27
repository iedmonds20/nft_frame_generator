#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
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
    rpcUrls: [
      'https://polygon-bor-rpc.publicnode.com',
      'https://polygon-rpc.com',
      'https://1rpc.io/matic'
    ]
  },
  base: {
    name: 'Base',
    chainId: 8453,
    explorer: 'https://basescan.org',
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
    rpcUrls: [
      'https://arbitrum-one-rpc.publicnode.com',
      'https://arb1.arbitrum.io/rpc'
    ]
  },
  optimism: {
    name: 'Optimism',
    chainId: 10,
    explorer: 'https://optimistic.etherscan.io',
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
  if (trimmed.startsWith('ar://')) {
    return `https://arweave.net/${trimmed.slice(5)}`;
  }
  if (trimmed.startsWith('<svg')) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(trimmed)}`;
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
        version: '1.1.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
    this.server.onerror = (error) => console.error('[MCP Error]', error);
    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'fetch_nft_metadata',
          description: 'Fetch NFT metadata (ERC-721, ERC-1155, CryptoPunks, data URIs, IPFS/Arweave) on Ethereum, Polygon, Base, Arbitrum, or Optimism.',
          inputSchema: {
            type: 'object',
            properties: {
              contractAddress: {
                type: 'string',
                description: 'The NFT contract address (0x...)',
                pattern: '^0x[a-fA-F0-9]{40}$'
              },
              tokenId: {
                type: 'string',
                description: 'The decimal token ID of the NFT'
              },
              network: {
                type: 'string',
                description: 'The blockchain network',
                enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'],
                default: 'ethereum'
              }
            },
            required: ['contractAddress', 'tokenId']
          }
        },
        {
          name: 'generate_nft_frame',
          description: 'Generate a custom print-ready PNG frame for an NFT with QR code. Saves to a safe .png path under MCP_OUTPUT_DIR (or cwd), or returns an MCP image block.',
          inputSchema: {
            type: 'object',
            properties: {
              contractAddress: {
                type: 'string',
                description: 'The NFT contract address',
                pattern: '^0x[a-fA-F0-9]{40}$'
              },
              tokenId: {
                type: 'string',
                description: 'The token ID'
              },
              network: {
                type: 'string',
                enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'],
                default: 'ethereum'
              },
              printWidth: {
                type: 'number',
                description: 'Print width in inches',
                default: 16,
                minimum: 4,
                maximum: 40
              },
              printHeight: {
                type: 'number',
                description: 'Print height in inches',
                default: 20,
                minimum: 4,
                maximum: 40
              },
              borderSize: {
                type: 'number',
                description: 'Border size in inches',
                default: 2,
                minimum: 0.5,
                maximum: 4
              },
              frameMaterial: {
                type: 'string',
                description: 'Frame material and color',
                enum: ['wood-black', 'wood-walnut', 'wood-oak', 'metal-gold', 'metal-silver', 'metal-bronze', 'metal-black', 'match-mat'],
                default: 'metal-gold'
              },
              matColor: {
                type: 'string',
                description: 'Mat board hex color (e.g. #ffffff)',
                default: '#ffffff'
              },
              qrPosition: {
                type: 'string',
                description: 'QR code position',
                enum: ['bottom-left', 'bottom-center', 'bottom-right'],
                default: 'bottom-center'
              },
              qrSize: {
                type: 'string',
                description: 'QR code size',
                enum: ['small', 'medium', 'large'],
                default: 'medium'
              },
              qrBorderColor: {
                type: 'string',
                description: 'QR border hex color or "match-mat"',
                default: '#ffd700'
              },
              qrBorderWidth: {
                type: 'number',
                description: 'QR border width ratio (0.05 to 0.2)',
                default: 0.1,
                minimum: 0.05,
                maximum: 0.2
              },
              dpi: {
                type: 'number',
                description: 'Output DPI (150 or 300)',
                enum: [150, 300],
                default: 300
              },
              outputPath: {
                type: 'string',
                description: 'Optional .png file path inside MCP_OUTPUT_DIR (defaults to cwd). If omitted, returns an MCP image block.'
              }
            },
            required: ['contractAddress', 'tokenId']
          }
        },
        {
          name: 'list_popular_nfts',
          description: 'Get a list of popular NFT collections with their verified contract addresses for testing',
          inputSchema: {
            type: 'object',
            properties: {}
          }
        },
        {
          name: 'validate_nft_contract',
          description: 'Validate if a contract address supports ERC-721 or ERC-1155',
          inputSchema: {
            type: 'object',
            properties: {
              contractAddress: {
                type: 'string',
                description: 'The contract address to validate',
                pattern: '^0x[a-fA-F0-9]{40}$'
              },
              network: {
                type: 'string',
                enum: ['ethereum', 'polygon', 'base', 'arbitrum', 'optimism'],
                default: 'ethereum'
              }
            },
            required: ['contractAddress']
          }
        }
      ]
    }));

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      try {
        switch (request.params.name) {
          case 'fetch_nft_metadata':
            return await this.fetchNFTMetadata(request.params.arguments);

          case 'generate_nft_frame':
            return await this.generateNFTFrame(request.params.arguments);

          case 'list_popular_nfts':
            return this.listPopularNFTs();

          case 'validate_nft_contract':
            return await this.validateNFTContract(request.params.arguments);

          default:
            throw new McpError(
              ErrorCode.MethodNotFound,
              `Unknown tool: ${request.params.name}`
            );
        }
      } catch (error) {
        if (error instanceof McpError) throw error;

        throw new McpError(
          ErrorCode.InternalError,
          `Tool execution failed: ${error.message}`
        );
      }
    });
  }

  async resolveNFTMetadata(contractAddress, tokenId, network = 'ethereum') {
    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig) throw new Error(`Unsupported network: ${network}`);
    if (!ADDRESS_RE.test(contractAddress)) throw new Error('Invalid contract address format');
    if (!TOKEN_ID_RE.test(String(tokenId))) throw new Error('Invalid token ID format');

    const tokenIdStr = String(tokenId);

    // Special case: CryptoPunks on Ethereum via CryptoPunksData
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
        content: [{
          type: 'text',
          text: JSON.stringify({ success: true, data }, null, 2)
        }]
      };
    } catch (error) {
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({ success: false, error: error.message }, null, 2)
        }],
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

      // 1. Frame outer border
      ctx.fillStyle = frameMaterial === 'match-mat'
        ? safeMatColor
        : (FRAME_COLORS[frameMaterial] || '#ffd700');
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // 2. Mat board
      const matteOffset = borderPixels * 0.2;
      ctx.fillStyle = safeMatColor;
      ctx.fillRect(matteOffset, matteOffset, canvasWidth - matteOffset * 2, canvasHeight - matteOffset * 2);

      // 3. Load and draw NFT image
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

      // 4. Generate and draw QR code
      const explorer = METADATA_STANDARDS[network].explorer;
      const qrUrl = `${explorer}/token/${encodeURIComponent(contractAddress)}?a=${encodeURIComponent(tokenId)}`;

      const qrSizes = {
        small: minDim * 0.10,
        medium: minDim * 0.15,
        large: minDim * 0.20
      };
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
        case 'bottom-left':
          qrX = sideMargin;
          break;
        case 'bottom-right':
          qrX = canvasWidth - qrPixelSize - sideMargin;
          break;
        case 'bottom-center':
        default:
          qrX = (canvasWidth - qrPixelSize) / 2;
          break;
      }

      const qrBorderPx = qrPixelSize * Math.min(0.2, Math.max(0.05, qrBorderWidth));
      ctx.fillStyle = safeQrBorderColor;
      ctx.fillRect(
        qrX - qrBorderPx,
        qrY - qrBorderPx,
        qrPixelSize + qrBorderPx * 2,
        qrPixelSize + qrBorderPx * 2
      );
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

      const base64 = buffer.toString('base64');
      return {
        content: [
          {
            type: 'image',
            data: base64,
            mimeType: 'image/png'
          },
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
        content: [{
          type: 'text',
          text: JSON.stringify({ success: false, error: error.message }, null, 2)
        }],
        isError: true
      };
    }
  }

  listPopularNFTs() {
    const popularNFTs = [
      { name: 'Bored Ape Yacht Club', contract: '0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D', network: 'ethereum', sampleTokenId: '1' },
      { name: 'CryptoPunks', contract: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Azuki', contract: '0xED5AF388653567Af2F388E6224dC7C4b3241C544', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Azuki Elementals', contract: '0xB6a37b5d14D502c3Ab0Ae6f3a0E058BC9517786e', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Doodles', contract: '0x8a90CAb2b38dba80c64b7734e58Ee1dB38B8992e', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Clone X', contract: '0x49cF6f5d44E70224e2E23fDcdd2C053F30aDA28B', network: 'ethereum', sampleTokenId: '1' },
      { name: 'Moonbirds', contract: '0x23581767a106ae21c074b2276D25e5C3e136a68b', network: 'ethereum', sampleTokenId: '1' }
    ];

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          collections: popularNFTs,
          note: 'Use these contract addresses for testing the NFT Frame Studio'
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
        text: JSON.stringify({
          success: false,
          isValid: false,
          error: lastError?.message || 'All RPC endpoints failed'
        }, null, 2)
      }],
      isError: true
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('NFT Frame Studio MCP server running on stdio');
  }
}

const server = new NFTFrameServer();
server.run().catch(console.error);
