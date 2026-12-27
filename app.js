// ==================== CONFIGURATION & STATE ====================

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
            'https://polygon-rpc.com',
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

const VALID_FRAME_MATERIALS = new Set([
    'wood-black', 'wood-walnut', 'wood-oak',
    'metal-gold', 'metal-silver', 'metal-bronze', 'metal-black', 'match-mat'
]);
const VALID_MAT_COLORS = new Set([
    '#ffffff', '#f5f5dc', '#000000', '#2c2c2c', '#8b4513', '#4169e1', '#dc143c'
]);
const VALID_QR_POSITIONS = new Set(['bottom-left', 'bottom-center', 'bottom-right']);
const VALID_QR_SIZES = new Set(['small', 'medium', 'large']);
const VALID_QR_BORDER_COLORS = new Set([
    '#ffd700', '#c0c0c0', '#000000', '#ffffff', '#cd7f32', '#ff0000', '#0000ff', 'match-mat'
]);
const VALID_QR_BORDER_WIDTHS = new Set([0.05, 0.1, 0.15, 0.2]);
const VALID_BORDER_SIZES = new Set([0.5, 1, 2, 3, 4]);

const POPULAR_COLLECTIONS = [
    { name: 'Bored Ape Yacht Club', contract: '0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D', network: 'ethereum', icon: '🐵', description: 'The iconic BAYC collection' },
    { name: 'CryptoPunks', contract: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB', network: 'ethereum', icon: '👾', description: 'The original on-chain NFT collection' },
    { name: 'Mutant Ape Yacht Club', contract: '0x60E4d786628Fea6478F785A6d7e704777c86a7c6', network: 'ethereum', icon: '🧬', description: 'BAYC mutant serum collection' },
    { name: 'Azuki', contract: '0xED5AF388653567Af2F388E6224dC7C4b3241C544', network: 'ethereum', icon: '🎴', description: 'Anime-inspired avatar collection' },
    { name: 'Azuki Elementals', contract: '0xB6a37b5d14D502c3Ab0Ae6f3a0E058BC9517786e', network: 'ethereum', icon: '⚡', description: 'Azuki Elementals collection' },
    { name: 'Doodles', contract: '0x8a90CAb2b38dba80c64b7734e58Ee1dB38B8992e', network: 'ethereum', icon: '✏️', description: 'Colorful hand-drawn characters' },
    { name: 'Clone X', contract: '0x49cF6f5d44E70224e2E23fDcdd2C053F30aDA28B', network: 'ethereum', icon: '🤖', description: 'RTFKT Studios avatar collection' },
    { name: 'Moonbirds', contract: '0x23581767a106ae21c074b2276D25e5C3e136a68b', network: 'ethereum', icon: '🦉', description: 'Proof Collective NFT' },
    { name: 'Pudgy Penguins', contract: '0xBd3531dA5CF5857e7CfAA92426877b022e612cf8', network: 'ethereum', icon: '🐧', description: 'Adorable penguin collection' },
    { name: 'World of Women', contract: '0xe785E82358879F061BC3dcAC6f0444462D4b5330', network: 'ethereum', icon: '👩', description: 'Diverse and powerful women' },
    { name: 'Cool Cats', contract: '0x1A92f7381B9F03921564a437210bB9396471050C', network: 'ethereum', icon: '😺', description: 'Cool cat avatar collection' },
    { name: 'VeeFriends', contract: '0xa3AEe8BcE55BEeA1951EF834B99f3Ac60d1ABeeB', network: 'ethereum', icon: '🦄', description: 'Gary Vee\'s NFT collection' },
    { name: 'Meebits', contract: '0x7Bd29408f11D2bFC23c34f18275bBf23bB716Bc7', network: 'ethereum', icon: '🧊', description: '3D voxel characters by Larva Labs' },
    { name: 'The Sandbox LAND', contract: '0x50f5474724e0Ee42D9a4e711ccFB275809Fd6d4a', network: 'ethereum', icon: '🏝️', description: 'Virtual real estate NFTs' },
    { name: 'Art Blocks Curated', contract: '0xa7d8d9ef8D8Ce8992Df33D8b8CF4Aebabd5bD270', network: 'ethereum', icon: '🎨', description: 'Generative art collection' },
    { name: 'Otherdeed for Otherside', contract: '0x34d85c9CDeB23FA97cb08333b511ac86E1C4E258', network: 'ethereum', icon: '🗺️', description: 'Yuga Labs metaverse land' }
];

const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
const isIOSDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);

const state = {
    nftData: null,
    selectedSize: { width: 16, height: 20 },
    borderSize: 2,
    frameMaterial: 'metal-gold',
    exportStyle: 'flat', // 'flat' or 'textured'
    exportDpi: isMobileDevice ? 150 : 300,
    qrPosition: 'bottom-center',
    qrSize: 'medium',
    qrBorderColor: '#ffd700',
    qrBorderWidth: 0.1,
    matColor: '#ffffff',
    contractAddress: '',
    tokenId: '',
    network: 'ethereum',
    ownershipProof: null,
    customImageObjectUrl: null
};

let collectionsInitialized = false;

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    initializeAIAssistant();
    initializeCollections();
    syncUIWithState();

    // Check ethers.js loaded
    if (typeof ethers === 'undefined') {
        showError('Failed to load ethers.js library. Please refresh the page.');
    }

    // Close modals on Escape key or backdrop click
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWalletModal();
            closeWcQrModal();
        }
    });

    const walletModal = document.getElementById('walletPickerModal');
    if (walletModal) {
        walletModal.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeWalletModal();
        });
    }

    const wcModal = document.getElementById('wcQrModal');
    if (wcModal) {
        wcModal.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) closeWcQrModal();
        });
    }
});

function switchTab(targetTab) {
    document.querySelectorAll('.tab-btn').forEach(b => {
        const isActive = b.dataset.tab === targetTab;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
    const targetEl = document.getElementById(`${targetTab}-tab`);
    if (targetEl) targetEl.classList.remove('hidden');
}

function initializeEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTab = e.currentTarget.dataset.tab;
            switchTab(targetTab);
        });
    });

    // Load NFT (manual entry)
    document.getElementById('loadNftBtn')?.addEventListener('click', loadNFT);

    // Load wallet NFTs
    document.getElementById('loadWalletBtn')?.addEventListener('click', loadWalletNFTs);

    // Load custom image
    document.getElementById('loadCustomImageBtn')?.addEventListener('click', loadCustomImage);

    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            state.selectedSize = {
                width: parseInt(target.dataset.width, 10),
                height: parseInt(target.dataset.height, 10)
            };
            syncUIWithState();
            generatePreview();
        });
    });

    // Border size
    document.querySelectorAll('[data-border]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.borderSize = parseFloat(e.currentTarget.dataset.border);
            syncUIWithState();
            generatePreview();
        });
    });

    // Frame material
    document.querySelectorAll('[data-material]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.frameMaterial = e.currentTarget.dataset.material;
            syncUIWithState();
            generatePreview();
        });
    });

    // Export frame finish
    document.querySelectorAll('[data-export-style]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.exportStyle = e.currentTarget.dataset.exportStyle;
            syncUIWithState();
            generatePreview();
        });
    });

    // Export DPI
    document.querySelectorAll('[data-export-dpi]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.exportDpi = parseInt(e.currentTarget.dataset.exportDpi, 10);
            syncUIWithState();
            updateExportDimensionsInfo();
        });
    });

    // QR position
    document.querySelectorAll('[data-qr-position]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.qrPosition = e.currentTarget.dataset.qrPosition;
            syncUIWithState();
            generatePreview();
        });
    });

    // QR size
    document.querySelectorAll('[data-qr-size]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.qrSize = e.currentTarget.dataset.qrSize;
            syncUIWithState();
            generatePreview();
        });
    });

    // QR border color
    document.querySelectorAll('[data-qr-border-color]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.qrBorderColor = e.currentTarget.dataset.qrBorderColor;
            syncUIWithState();
            generatePreview();
        });
    });

    // QR border width
    document.querySelectorAll('[data-qr-border-width]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.qrBorderWidth = parseFloat(e.currentTarget.dataset.qrBorderWidth);
            syncUIWithState();
            generatePreview();
        });
    });

    // Mat board color
    document.querySelectorAll('[data-mat-color]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            state.matColor = e.currentTarget.dataset.matColor;
            syncUIWithState();
            generatePreview();
        });
    });

    // Preview, Download, IPFS
    document.getElementById('generateBtn')?.addEventListener('click', generatePreview);
    document.getElementById('downloadBtn')?.addEventListener('click', downloadFrame);
    document.getElementById('uploadIpfsBtn')?.addEventListener('click', handleIpfsUploadClick);
    document.getElementById('confirmIpfsUploadBtn')?.addEventListener('click', savePinataAndUpload);
    document.getElementById('copyIpfsBtn')?.addEventListener('click', copyIPFSLink);

    // Ownership Proof & Modals
    document.getElementById('connectWalletBtn')?.addEventListener('click', connectWalletAndSign);
    document.getElementById('closeWalletModalBtn')?.addEventListener('click', closeWalletModal);
    document.getElementById('closeWcQrModalBtn')?.addEventListener('click', closeWcQrModal);
    document.querySelectorAll('[data-wallet-option]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            walletPickerSelect(e.currentTarget.dataset.walletOption);
        });
    });
}

function syncUIWithState() {
    document.querySelectorAll('.size-btn').forEach(btn => {
        const match =
            parseInt(btn.dataset.width, 10) === state.selectedSize.width &&
            parseInt(btn.dataset.height, 10) === state.selectedSize.height;
        btn.classList.toggle('active', match);
    });

    document.querySelectorAll('[data-border]').forEach(btn => {
        btn.classList.toggle('active', parseFloat(btn.dataset.border) === state.borderSize);
    });

    document.querySelectorAll('[data-material]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.material === state.frameMaterial);
    });

    document.querySelectorAll('[data-export-style]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.exportStyle === state.exportStyle);
    });

    document.querySelectorAll('[data-export-dpi]').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.exportDpi, 10) === state.exportDpi);
    });

    document.querySelectorAll('[data-qr-position]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.qrPosition === state.qrPosition);
    });

    document.querySelectorAll('[data-qr-size]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.qrSize === state.qrSize);
    });

    document.querySelectorAll('[data-qr-border-color]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.qrBorderColor === state.qrBorderColor);
    });

    document.querySelectorAll('[data-qr-border-width]').forEach(btn => {
        btn.classList.toggle('active', parseFloat(btn.dataset.qrBorderWidth) === state.qrBorderWidth);
    });

    document.querySelectorAll('[data-mat-color]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.matColor === state.matColor);
    });

    updateSelectedInfo();
    updateExportDimensionsInfo();
}

function updateSelectedInfo() {
    const info = document.getElementById('selectedSize');
    if (info) {
        info.textContent = `Selected: ${state.selectedSize.width}" × ${state.selectedSize.height}"`;
    }
}

function updateExportDimensionsInfo() {
    const el = document.getElementById('exportDimensionsInfo');
    if (!el) return;
    const wPx = state.selectedSize.width * state.exportDpi;
    const hPx = state.selectedSize.height * state.exportDpi;
    el.textContent = `Export size: ${wPx.toLocaleString()} × ${hPx.toLocaleString()} px (${state.selectedSize.width}" × ${state.selectedSize.height}" at ${state.exportDpi} DPI)`;
}

function resetOwnershipProof() {
    state.ownershipProof = null;
    const statusDiv = document.getElementById('ownershipProofStatus');
    const detailsSpan = document.getElementById('proofDetails');
    const btn = document.getElementById('connectWalletBtn');
    if (statusDiv) statusDiv.classList.add('hidden');
    if (detailsSpan) detailsSpan.textContent = '';
    if (btn) {
        btn.textContent = '🔗 Connect Wallet & Sign Proof';
        btn.disabled = false;
    }
}

function showWorkflowSections(isCustomImage = false) {
    document.getElementById('nft-preview-section')?.classList.remove('hidden');
    document.getElementById('ai-assistant-section')?.classList.remove('hidden');
    document.getElementById('size-selection-section')?.classList.remove('hidden');
    document.getElementById('frame-customization-section')?.classList.remove('hidden');
    document.getElementById('preview-section')?.classList.remove('hidden');
    document.getElementById('ownershipProofBlock')?.classList.toggle('hidden', isCustomImage);
    document.getElementById('nft-preview-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ==================== NFT & IMAGE LOADING ====================

function isSafeHttpOrDataImageUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    return (
        trimmed.startsWith('https://') ||
        trimmed.startsWith('http://') ||
        trimmed.startsWith('blob:') ||
        trimmed.startsWith('data:image/')
    );
}

function normalizeMediaUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (trimmed.startsWith('ipfs://')) {
        const path = trimmed.replace(/^ipfs:\/\/(ipfs\/)?/, '');
        return `${IPFS_GATEWAYS[0]}${path}`;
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
    if (url.startsWith('ipfs://')) {
        return url.replace(/^ipfs:\/\/(ipfs\/)?/, '');
    }
    const match = url.match(/\/ipfs\/(.+)$/);
    return match ? match[1] : null;
}

function parseTokenIdToDecimal(rawTokenId) {
    const str = String(rawTokenId ?? '').trim();
    if (!str) return '';
    if (str.startsWith('0x') || str.startsWith('0X')) {
        try {
            return BigInt(str).toString(10);
        } catch (_) {
            return str;
        }
    }
    return str;
}

async function loadNFT() {
    if (typeof ethers === 'undefined') {
        showError('Required library (ethers.js) not loaded. Please refresh the page.');
        return;
    }

    try {
        const contractInput = document.getElementById('contract').value.trim();
        const tokenIdInput = document.getElementById('tokenId').value.trim();
        const network = document.getElementById('network').value;

        if (!METADATA_STANDARDS[network]) {
            showError('Unsupported network selected.');
            return;
        }

        if (!contractInput || !tokenIdInput) {
            showError('Please enter both contract address and token ID.');
            return;
        }

        if (!/^0x[a-fA-F0-9]{40}$/.test(contractInput)) {
            showError('Invalid contract address format (expected 0x followed by 40 hex characters).');
            return;
        }

        if (!/^\d+$/.test(tokenIdInput)) {
            showError('Token ID must be a non-negative integer.');
            return;
        }

        if (tokenIdInput.length > 78) {
            showError('Token ID exceeds uint256 maximum length.');
            return;
        }

        state.contractAddress = contractInput;
        state.tokenId = tokenIdInput;
        state.network = network;
        resetOwnershipProof();

        showLoading(true);
        hideError();

        const metadata = await fetchNFTMetadata(contractInput, tokenIdInput, network);
        if (!metadata.image) {
            throw new Error('No image found in NFT metadata.');
        }

        state.nftData = metadata;
        displayNFT(metadata);
        showWorkflowSections(false);
        await generatePreview();
        showLoading(false);
    } catch (error) {
        console.error('Error in loadNFT:', error);
        showError(error.message || 'Failed to load NFT. Please check the contract address and token ID.');
        showLoading(false);
    }
}

async function loadCustomImage() {
    const fileInput = document.getElementById('customImageFile');
    const titleInput = document.getElementById('customImageName');
    const qrInput = document.getElementById('customQrUrl');

    const file = fileInput?.files?.[0];
    if (!file) {
        showError('Please choose an image file first.');
        return;
    }

    if (!file.type.startsWith('image/')) {
        showError('Selected file is not a supported image.');
        return;
    }

    const customQrUrl = (qrInput?.value || '').trim();
    if (customQrUrl && !/^https?:\/\//i.test(customQrUrl)) {
        showError('Custom QR URL must start with http:// or https://');
        return;
    }

    hideError();
    resetOwnershipProof();

    if (state.customImageObjectUrl) {
        URL.revokeObjectURL(state.customImageObjectUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    state.customImageObjectUrl = objectUrl;
    state.contractAddress = '';
    state.tokenId = '';

    const metadata = {
        name: (titleInput?.value || '').trim() || file.name.replace(/\.[^.]+$/, ''),
        description: 'Custom uploaded artwork',
        image: objectUrl,
        isCustomImage: true,
        customQrUrl
    };

    state.nftData = metadata;
    displayNFT(metadata);
    showWorkflowSections(true);
    await generatePreview();
}

async function fetchJsonWithIpfsFallback(uri) {
    // Handle on-chain data URIs (base64 or UTF-8 JSON)
    if (uri.startsWith('data:')) {
        const commaIdx = uri.indexOf(',');
        if (commaIdx === -1) throw new Error('Malformed data URI in tokenURI');
        const header = uri.slice(0, commaIdx);
        const payload = uri.slice(commaIdx + 1);
        const jsonText = header.includes(';base64')
            ? atob(payload)
            : decodeURIComponent(payload);
        return JSON.parse(jsonText);
    }

    const ipfsPath = extractIpfsPath(uri);
    const urlsToTry = ipfsPath
        ? IPFS_GATEWAYS.map(gw => `${gw}${ipfsPath}`)
        : [normalizeMediaUrl(uri)];

    let lastError;
    for (const url of urlsToTry) {
        try {
            const resp = await fetch(url);
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            return await resp.json();
        } catch (err) {
            lastError = err;
        }
    }
    throw new Error(`Failed to fetch NFT metadata JSON: ${lastError?.message || 'Unknown error'}`);
}

async function fetchCryptoPunkMetadata(tokenId, rpcUrls) {
    const punkId = parseInt(tokenId, 10);
    if (Number.isNaN(punkId) || punkId < 0 || punkId > 9999) {
        throw new Error('CryptoPunks Token ID must be between 0 and 9999.');
    }

    const abi = [
        'function punkImageSvg(uint16 index) view returns (string)',
        'function punkAttributes(uint16 index) view returns (string)'
    ];

    let lastErr;
    for (const rpcUrl of rpcUrls) {
        try {
            const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
            const dataContract = new ethers.Contract(CRYPTOPUNKS_DATA_CONTRACT, abi, provider);
            const [svgDataUri, attrs] = await Promise.all([
                dataContract.punkImageSvg(punkId),
                dataContract.punkAttributes(punkId).catch(() => '')
            ]);
            return {
                name: `CryptoPunk #${punkId}`,
                description: attrs || 'On-chain CryptoPunk rendered via CryptoPunksData',
                image: normalizeMediaUrl(svgDataUri),
                contractAddress: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB',
                tokenId: String(punkId)
            };
        } catch (err) {
            lastErr = err;
        }
    }
    throw new Error(`Failed to load CryptoPunk on-chain data: ${lastErr?.message || 'RPC unavailable'}`);
}

async function fetchNFTMetadata(contractAddress, tokenId, network) {
    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig) {
        throw new Error(`Unsupported network: ${network}`);
    }

    // Special handling for original CryptoPunks (pre-ERC-721)
    if (network === 'ethereum' && contractAddress.toLowerCase() === CRYPTOPUNKS_CONTRACT) {
        return await fetchCryptoPunkMetadata(tokenId, netConfig.rpcUrls);
    }

    const erc721Abi = ['function tokenURI(uint256 tokenId) view returns (string)'];
    const erc1155Abi = ['function uri(uint256 id) view returns (string)'];

    let tokenURI;
    let isErc1155 = false;
    let lastRpcError;

    for (const rpcUrl of netConfig.rpcUrls) {
        try {
            const provider = new ethers.providers.JsonRpcProvider(rpcUrl);

            // Try ERC-721 tokenURI first
            try {
                const contract721 = new ethers.Contract(contractAddress, erc721Abi, provider);
                tokenURI = await contract721.tokenURI(tokenId);
                if (tokenURI) break;
            } catch (err721) {
                lastRpcError = err721;
            }

            // Fallback to ERC-1155 uri(uint256)
            try {
                const contract1155 = new ethers.Contract(contractAddress, erc1155Abi, provider);
                const raw1155Uri = await contract1155.uri(tokenId);
                if (raw1155Uri) {
                    const hexId = BigInt(tokenId).toString(16).padStart(64, '0');
                    tokenURI = raw1155Uri.replace(/\{id\}/gi, hexId);
                    isErc1155 = true;
                    break;
                }
            } catch (err1155) {
                lastRpcError = err1155;
            }
        } catch (err) {
            lastRpcError = err;
        }
    }

    if (!tokenURI) {
        console.error('All RPC endpoints failed:', lastRpcError);
        throw new Error(
            `Unable to fetch NFT metadata on ${netConfig.name}. Verify the network, contract address (ERC-721 or ERC-1155), and token ID.`
        );
    }

    const metadata = await fetchJsonWithIpfsFallback(tokenURI);
    const rawImage = metadata.image || metadata.image_url || metadata.image_data || '';
    const imageUrl = normalizeMediaUrl(rawImage);

    if (!imageUrl) {
        throw new Error('No image found in NFT metadata.');
    }

    return {
        name: metadata.name || `NFT #${tokenId}`,
        description: metadata.description || '',
        image: imageUrl,
        contractAddress,
        tokenId,
        standard: isErc1155 ? 'ERC-1155' : 'ERC-721'
    };
}

function displayNFT(metadata) {
    const imgEl = document.getElementById('nftImage');
    if (imgEl && isSafeHttpOrDataImageUrl(metadata.image)) {
        const candidates = [metadata.image];
        const ipfsPath = extractIpfsPath(metadata.image);
        if (ipfsPath) {
            for (const gw of IPFS_GATEWAYS) {
                const candidate = `${gw}${ipfsPath}`;
                if (!candidates.includes(candidate)) candidates.push(candidate);
            }
        }
        if (metadata.image.startsWith('http://') || metadata.image.startsWith('https://')) {
            candidates.push(`https://wsrv.nl/?url=${encodeURIComponent(metadata.image)}&output=png`);
        }

        let idx = 0;
        imgEl.onerror = () => {
            idx += 1;
            if (idx < candidates.length) {
                imgEl.src = candidates[idx];
            } else {
                imgEl.onerror = null;
            }
        };
        imgEl.src = candidates[0];
    }
    const nameEl = document.getElementById('nftName');
    if (nameEl) nameEl.textContent = metadata.name || 'Unnamed NFT';
    const descEl = document.getElementById('nftDescription');
    if (descEl) descEl.textContent = metadata.description || 'No description available';
}

// ==================== WALLET BROWSER (BLOCKSCOUT PUBLIC API) ====================

async function loadWalletNFTs() {
    const walletAddress = document.getElementById('walletAddress').value.trim();
    const network = document.getElementById('walletNetwork')?.value || 'ethereum';

    if (!walletAddress) {
        showError('Please enter a wallet address.');
        return;
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(walletAddress)) {
        showError('Invalid wallet address format.');
        return;
    }

    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig) {
        showError('Unsupported network selected.');
        return;
    }

    showLoading(true);
    hideError();

    try {
        const apiUrl = `${netConfig.blockscoutApi}/addresses/${encodeURIComponent(walletAddress)}/nft?type=ERC-721,ERC-1155`;
        const response = await fetch(apiUrl, { headers: { Accept: 'application/json' } });
        if (!response.ok) {
            throw new Error(`Explorer API returned HTTP ${response.status}`);
        }

        const data = await response.json();
        const items = Array.isArray(data.items) ? data.items : [];

        if (items.length === 0) {
            showError(`No NFTs found in this wallet on ${netConfig.name}.`);
            showLoading(false);
            return;
        }

        displayWalletNFTs(items, network);
        showLoading(false);
    } catch (error) {
        console.error('Error loading wallet NFTs:', error);
        showError(`Failed to load wallet NFTs on ${netConfig.name}: ${error.message}`);
        showLoading(false);
    }
}

function displayWalletNFTs(nfts, network) {
    const grid = document.getElementById('walletNftsGrid');
    grid.replaceChildren();
    grid.classList.remove('hidden');

    const placeholderSvg =
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Crect fill='%23e5e7eb' width='150' height='150'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236b7280' font-family='sans-serif' font-size='13'%3ENo Preview%3C/text%3E%3C/svg%3E";

    const list = nfts.slice(0, 50);

    list.forEach(nft => {
        const metadata = nft.metadata || {};
        const contractAddr = nft.token?.address_hash || nft.token?.address || '';
        const tokenId = parseTokenIdToDecimal(nft.id);
        const nftName = metadata.name || nft.token?.name || 'Unnamed NFT';
        const rawImage = nft.image_url || metadata.image || '';
        const normalizedImage = normalizeMediaUrl(rawImage);

        if (!/^0x[a-fA-F0-9]{40}$/.test(contractAddr) || !tokenId) return;

        // Safe DOM creation (no innerHTML with untrusted metadata)
        const item = document.createElement('div');
        item.className = 'nft-grid-item';

        const img = document.createElement('img');
        img.alt = nftName;
        img.loading = 'lazy';
        img.src = isSafeHttpOrDataImageUrl(normalizedImage) ? normalizedImage : placeholderSvg;
        img.addEventListener('error', () => {
            if (img.src !== placeholderSvg) img.src = placeholderSvg;
        });

        const info = document.createElement('div');
        info.className = 'nft-grid-item-info';

        const nameEl = document.createElement('div');
        nameEl.className = 'nft-grid-item-name';
        nameEl.textContent = nftName;

        const idEl = document.createElement('div');
        idEl.className = 'nft-grid-item-id';
        idEl.textContent = `ID: ${tokenId.length > 14 ? `${tokenId.slice(0, 12)}…` : tokenId}`;

        info.appendChild(nameEl);
        info.appendChild(idEl);
        item.appendChild(img);
        item.appendChild(info);

        item.addEventListener('click', () => {
            document.querySelectorAll('.nft-grid-item').forEach(i => i.classList.remove('selected'));
            item.classList.add('selected');

            document.getElementById('network').value = network;
            document.getElementById('contract').value = contractAddr;
            document.getElementById('tokenId').value = tokenId;

            switchTab('manual');
            loadNFT();
        });

        grid.appendChild(item);
    });

    if (grid.children.length === 0) {
        const msg = document.createElement('p');
        msg.style.gridColumn = '1 / -1';
        msg.style.textAlign = 'center';
        msg.style.color = '#666';
        msg.textContent = 'No compatible ERC-721 / ERC-1155 NFTs found in this wallet.';
        grid.appendChild(msg);
    }
}

// ==================== POPULAR COLLECTIONS ====================

function initializeCollections() {
    if (collectionsInitialized) return;
    collectionsInitialized = true;

    displayCollections(POPULAR_COLLECTIONS);

    const searchInput = document.getElementById('collectionSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = POPULAR_COLLECTIONS.filter(collection =>
                collection.name.toLowerCase().includes(query) ||
                collection.description.toLowerCase().includes(query)
            );
            displayCollections(filtered);
        });
    }

    document.getElementById('loadCollectionNftBtn')?.addEventListener('click', loadCollectionNFT);
}

function displayCollections(collections) {
    const grid = document.getElementById('collectionsGrid');
    if (!grid) return;
    grid.replaceChildren();

    if (collections.length === 0) {
        const p = document.createElement('p');
        p.style.gridColumn = '1 / -1';
        p.style.textAlign = 'center';
        p.style.color = '#666';
        p.textContent = 'No collections found matching your search.';
        grid.appendChild(p);
        return;
    }

    collections.forEach(collection => {
        const card = document.createElement('div');
        card.className = 'collection-card';

        const iconDiv = document.createElement('div');
        iconDiv.className = 'collection-icon';
        iconDiv.textContent = collection.icon;

        const nameDiv = document.createElement('div');
        nameDiv.className = 'collection-name';
        nameDiv.textContent = collection.name;

        const descDiv = document.createElement('div');
        descDiv.className = 'collection-description';
        descDiv.textContent = collection.description;

        card.appendChild(iconDiv);
        card.appendChild(nameDiv);
        card.appendChild(descDiv);

        card.addEventListener('click', () => {
            document.querySelectorAll('.collection-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');

            const section = document.getElementById('collectionNftsSection');
            section.classList.remove('hidden');
            document.getElementById('collectionNftsTitle').textContent = `Enter Token ID for ${collection.name}`;
            section.dataset.contract = collection.contract;
            section.dataset.network = collection.network || 'ethereum';
        });

        grid.appendChild(card);
    });
}

function loadCollectionNFT() {
    const section = document.getElementById('collectionNftsSection');
    const contract = section.dataset.contract;
    const network = section.dataset.network || 'ethereum';
    const tokenId = document.getElementById('tokenIdSearch').value.trim();

    if (!contract) {
        showError('Please select a collection first.');
        return;
    }

    if (!tokenId) {
        showError('Please enter a token ID.');
        return;
    }

    document.getElementById('network').value = network;
    document.getElementById('contract').value = contract;
    document.getElementById('tokenId').value = tokenId;

    switchTab('manual');
    loadNFT();
}

// ==================== UNIFIED CANVAS RENDERING & EXPORT ====================

function getFrameColor(material) {
    const colors = {
        'wood-black': '#2c2c2c',
        'wood-walnut': '#5c4033',
        'wood-oak': '#b8986e',
        'metal-gold': '#ffd700',
        'metal-silver': '#c0c0c0',
        'metal-bronze': '#cd7f32',
        'metal-black': '#3c3c3c'
    };
    return colors[material] || '#ffd700';
}

function drawWoodGrain(ctx, width, height, material) {
    const grainDensity = 100;
    const grainVariation = material === 'wood-oak' ? 0.3 : 0.2;

    ctx.save();
    ctx.globalAlpha = 0.15;

    for (let i = 0; i < grainDensity; i++) {
        const x = (i / grainDensity) * width;
        const variation = ((i * 37) % 100) / 100 * grainVariation;

        ctx.beginPath();
        ctx.moveTo(x, 0);
        const step = Math.max(5, Math.floor(height / 200));
        for (let y = 0; y < height; y += step) {
            const wave = Math.sin(y * 0.05 + i * 0.1) * 2;
            ctx.lineTo(x + wave, y);
        }

        ctx.strokeStyle = `rgba(0, 0, 0, ${0.1 + variation})`;
        ctx.lineWidth = i % 3 === 0 ? 2 : 1;
        ctx.stroke();
    }

    ctx.restore();
}

function drawFrameBackground(ctx, width, height, borderPixels, material, textured) {
    const baseColor = material === 'match-mat' ? state.matColor : getFrameColor(material);
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);

    if (!textured || material === 'match-mat') {
        return;
    }

    if (material.startsWith('wood-')) {
        drawWoodGrain(ctx, width, height, material);
    }

    const bevelSize = borderPixels * 0.15;

    const highlightGradient = ctx.createLinearGradient(0, 0, bevelSize * 2, bevelSize * 2);
    highlightGradient.addColorStop(0, material.startsWith('wood-') ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.4)');
    highlightGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = highlightGradient;
    ctx.fillRect(0, 0, width, bevelSize * 2);
    ctx.fillRect(0, 0, bevelSize * 2, height);

    const shadowGradient = ctx.createLinearGradient(width - bevelSize * 2, height - bevelSize * 2, width, height);
    shadowGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    shadowGradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
    ctx.fillStyle = shadowGradient;
    ctx.fillRect(0, height - bevelSize * 2, width, bevelSize * 2);
    ctx.fillRect(width - bevelSize * 2, 0, bevelSize * 2, height);
}

function drawQRCodeOnCanvas(ctx, canvasWidth, canvasHeight, borderPixels, qrReservedHeight, minDim, qrUrl) {
    if (!qrUrl) return;

    const qrSizes = {
        small: minDim * 0.10,
        medium: minDim * 0.15,
        large: minDim * 0.20
    };
    const qrSize = Math.max(32, Math.round(qrSizes[state.qrSize] || qrSizes.medium));

    const qrContainer = document.createElement('div');
    qrContainer.style.display = 'none';
    document.body.appendChild(qrContainer);

    try {
        new QRCode(qrContainer, {
            text: qrUrl,
            width: qrSize,
            height: qrSize,
            colorDark: '#000000',
            colorLight: '#ffffff',
            // CorrectLevel.M keeps signed verification URLs crisp and easily scannable in print
            correctLevel: QRCode.CorrectLevel.M
        });

        const qrCanvasEl = qrContainer.querySelector('canvas');
        if (qrCanvasEl) {
            const qrZoneTop = canvasHeight - borderPixels - qrReservedHeight;
            const qrZoneBottom = canvasHeight - borderPixels;
            const qrY = (qrZoneTop + qrZoneBottom) / 2 - qrSize / 2;
            const sideMargin = Math.max(borderPixels, minDim * 0.05);

            let qrX;
            switch (state.qrPosition) {
                case 'bottom-left':
                    qrX = sideMargin;
                    break;
                case 'bottom-right':
                    qrX = canvasWidth - qrSize - sideMargin;
                    break;
                case 'bottom-center':
                default:
                    qrX = (canvasWidth - qrSize) / 2;
                    break;
            }

            const qrBorderWidth = qrSize * state.qrBorderWidth;
            ctx.fillStyle = state.qrBorderColor === 'match-mat' ? state.matColor : state.qrBorderColor;
            ctx.fillRect(
                qrX - qrBorderWidth,
                qrY - qrBorderWidth,
                qrSize + qrBorderWidth * 2,
                qrSize + qrBorderWidth * 2
            );

            ctx.drawImage(qrCanvasEl, qrX, qrY, qrSize, qrSize);
        }
    } finally {
        document.body.removeChild(qrContainer);
    }
}

async function renderFrameToCanvas(canvas, img, dpi) {
    const ctx = canvas.getContext('2d');
    const canvasWidth = Math.round(state.selectedSize.width * dpi);
    const canvasHeight = Math.round(state.selectedSize.height * dpi);
    const minDim = Math.min(canvasWidth, canvasHeight);

    // Clamp effective border so small prints with thick borders never invert image dimensions
    const requestedBorderPx = state.borderSize * dpi;
    const borderPixels = Math.min(requestedBorderPx, minDim * 0.22);

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const textured = state.exportStyle === 'textured';

    // 1. Frame outer border
    drawFrameBackground(ctx, canvasWidth, canvasHeight, borderPixels, state.frameMaterial, textured);

    // 2. Mat board
    const matteOffset = borderPixels * 0.2;
    ctx.fillStyle = state.matColor;
    ctx.fillRect(matteOffset, matteOffset, canvasWidth - matteOffset * 2, canvasHeight - matteOffset * 2);

    if (textured) {
        const matShadow = ctx.createLinearGradient(matteOffset, matteOffset, matteOffset + 20, matteOffset + 20);
        matShadow.addColorStop(0, 'rgba(0, 0, 0, 0.1)');
        matShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = matShadow;
        ctx.fillRect(matteOffset, matteOffset, canvasWidth - matteOffset * 2, canvasHeight - matteOffset * 2);
    }

    // 3. Artwork layout (reserve bottom space for QR only when a QR URL exists)
    const qrUrl = generateQRCodeUrl();
    const qrReservedHeight = qrUrl ? minDim * 0.26 : 0;
    const imageAreaWidth = Math.max(1, canvasWidth - borderPixels * 2);
    const imageAreaHeight = Math.max(1, canvasHeight - borderPixels * 2 - qrReservedHeight);

    const imgAspect = img.naturalWidth && img.naturalHeight
        ? img.naturalWidth / img.naturalHeight
        : img.width / img.height;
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

    // 4. QR code (always includes ownership proof when signed)
    drawQRCodeOnCanvas(ctx, canvasWidth, canvasHeight, borderPixels, qrReservedHeight, minDim, qrUrl);

    // 5. Optional inner frame depth shadow
    if (textured) {
        const depthGrad = ctx.createLinearGradient(0, 0, matteOffset * 2, matteOffset * 2);
        depthGrad.addColorStop(0, 'rgba(0, 0, 0, 0.3)');
        depthGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = depthGrad;
        ctx.fillRect(0, 0, matteOffset * 2, canvasHeight);
        ctx.fillRect(0, 0, canvasWidth, matteOffset * 2);
    }
}

async function generatePreview() {
    if (!state.nftData) return;

    const canvas = document.getElementById('previewCanvas');
    if (!canvas) return;

    let loaded;
    try {
        loaded = await loadImageForPreview(state.nftData.image);
    } catch (error) {
        console.error('Failed to load NFT image:', error);
        showError('Failed to load NFT image. The image host may be unavailable or blocking requests.');
        return;
    }

    try {
        await renderFrameToCanvas(canvas, loaded.img, 72);
    } finally {
        loaded.revoke();
    }

    document.getElementById('downloadBtn')?.classList.remove('hidden');
    document.getElementById('uploadIpfsBtn')?.classList.remove('hidden');
    document.getElementById('print-recommendations-section')?.classList.remove('hidden');

    updateExportDimensionsInfo();
    updatePricingEstimates();
}

async function downloadFrame() {
    if (!state.nftData) return;

    const btn = document.getElementById('downloadBtn');
    const originalText = btn ? btn.textContent : 'Download High-Res Image';

    try {
        hideError();
        if (btn) {
            btn.disabled = true;
            btn.textContent = `⏳ Rendering ${state.exportDpi} DPI PNG…`;
        }

        const canvas = document.createElement('canvas');
        const loaded = await loadImageCORSSafe(state.nftData.image);
        try {
            await renderFrameToCanvas(canvas, loaded.img, state.exportDpi);
        } finally {
            loaded.revoke();
        }

        const slug = state.nftData.isCustomImage
            ? 'custom'
            : `${state.network}-${state.contractAddress.slice(0, 8)}-${state.tokenId}`;
        const filename = `nft-print-${slug}-${state.selectedSize.width}x${state.selectedSize.height}-${state.exportDpi}dpi.png`;

        if (isIOSDevice) {
            const dataUrl = canvas.toDataURL('image/png');
            const win = window.open('', '_blank');
            if (win) {
                win.document.open();
                win.document.write(
                    `<!DOCTYPE html><html><head><title>Save Image</title></head>` +
                    `<body style="margin:0;background:#000;display:flex;flex-direction:column;align-items:center;padding:10px">` +
                    `<p style="color:#fff;font-family:sans-serif;text-align:center">Long-press the image below and choose "Save to Photos".</p>` +
                    `<img src="${dataUrl}" style="max-width:100%;height:auto"></body></html>`
                );
                win.document.close();
            } else {
                showError('Pop-up blocked. Please allow pop-ups to save the image on iOS.');
            }
        } else {
            const blob = await new Promise((resolve, reject) => {
                canvas.toBlob(b => (b ? resolve(b) : reject(new Error('Canvas export failed (image may be too large for browser memory). Try 150 DPI.'))), 'image/png');
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
    } catch (error) {
        console.error('Download failed:', error);
        showError(`Download failed: ${error.message}`);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.textContent = originalText;
        }
    }
}

// ==================== CORS-SAFE IMAGE LOADERS ====================

function loadImageElement(url, useCORS) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        if (useCORS) img.crossOrigin = 'anonymous';
        img.onload = () => resolve({ img, revoke: () => {} });
        img.onerror = () => reject(new Error(`Failed to load ${url}`));
        img.src = url;
    });
}

async function fetchProxyToImage(proxyUrl) {
    const resp = await fetch(proxyUrl);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const blob = await resp.blob();
    const objectUrl = URL.createObjectURL(blob);
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({ img, revoke: () => URL.revokeObjectURL(objectUrl) });
        img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error(`Invalid image blob from ${proxyUrl}`));
        };
        img.src = objectUrl;
    });
}

async function loadImageCORSSafe(src) {
    const normalizedSrc = normalizeMediaUrl(src);

    // Local blob: or data: URIs are already same-origin and never taint canvas
    if (normalizedSrc.startsWith('blob:') || normalizedSrc.startsWith('data:')) {
        return await loadImageElement(normalizedSrc, false);
    }

    const ipfsPath = extractIpfsPath(normalizedSrc);
    const strategies = [
        () => loadImageElement(normalizedSrc, true)
    ];

    if (ipfsPath) {
        for (const gw of IPFS_GATEWAYS) {
            const url = `${gw}${ipfsPath}`;
            if (url !== normalizedSrc) {
                strategies.push(() => loadImageElement(url, true));
            }
        }
    }

    strategies.push(
        () => fetchProxyToImage(`https://wsrv.nl/?url=${encodeURIComponent(normalizedSrc)}&output=png`),
        () => fetchProxyToImage(`https://api.allorigins.win/raw?url=${encodeURIComponent(normalizedSrc)}`),
        () => fetchProxyToImage(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(normalizedSrc)}`)
    );

    for (const strategy of strategies) {
        try {
            return await strategy();
        } catch (_) {
            // Try next strategy
        }
    }

    throw new Error('Unable to load image for export — all CORS and proxy strategies failed.');
}

async function loadImageForPreview(src) {
    try {
        return await loadImageCORSSafe(src);
    } catch (_) {
        // Last-resort no-CORS fallback for preview display only
        return await loadImageElement(normalizeMediaUrl(src), false);
    }
}

// ==================== PRICING (SAFE DOM) ====================

function updatePricingEstimates() {
    const size = `${state.selectedSize.width}" × ${state.selectedSize.height}"`;
    const priceSizeEl = document.getElementById('priceSize');
    if (priceSizeEl) priceSizeEl.textContent = size;

    const squareInches = state.selectedSize.width * state.selectedSize.height;

    const printfulBase = 15 + squareInches * 0.08;
    const mpixBase = 20 + squareInches * 0.10;
    const nationsBase = 12 + squareInches * 0.06;
    const canvaspopBase = 25 + squareInches * 0.12;
    const shutterflyBase = 10 + squareInches * 0.05;
    const frameBaseCost = 30 + squareInches * 0.15;

    const priceData = [
        { site: 'Printful', print: printfulBase, framed: printfulBase + frameBaseCost },
        { site: 'Mpix', print: mpixBase, framed: mpixBase + frameBaseCost + 10 },
        { site: 'Nations Photo', print: nationsBase, framed: nationsBase + frameBaseCost - 10 },
        { site: 'Canvaspop', print: canvaspopBase, framed: canvaspopBase + frameBaseCost },
        { site: 'Shutterfly', print: shutterflyBase, framed: shutterflyBase + frameBaseCost - 5 }
    ];

    const priceGrid = document.getElementById('priceGrid');
    if (!priceGrid) return;
    priceGrid.replaceChildren();

    priceData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'price-item';

        const siteEl = document.createElement('div');
        siteEl.className = 'site-name';
        siteEl.textContent = item.site;

        const priceEl = document.createElement('div');
        priceEl.className = 'price';
        priceEl.textContent = `$${Math.round(item.print)}`;

        const noteEl = document.createElement('div');
        noteEl.className = 'price-note';
        noteEl.textContent = 'Print only';

        const framedEl = document.createElement('div');
        framedEl.style.marginTop = '0.5rem';
        framedEl.style.opacity = '0.8';
        framedEl.style.fontSize = '0.875rem';
        framedEl.textContent = `$${Math.round(item.framed)} framed`;

        card.appendChild(siteEl);
        card.appendChild(priceEl);
        card.appendChild(noteEl);
        card.appendChild(framedEl);
        priceGrid.appendChild(card);
    });
}

// ==================== UI HELPERS ====================

function showLoading(show) {
    document.getElementById('loading')?.classList.toggle('hidden', !show);
}

function showError(message) {
    const errorEl = document.getElementById('error');
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
}

function hideError() {
    document.getElementById('error')?.classList.add('hidden');
}

// ==================== AI ASSISTANT ====================

function encodeKey(key) {
    if (!key) return '';
    return btoa(key.split('').map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ (i % 256))).join(''));
}

function decodeKey(encoded) {
    if (!encoded) return '';
    try {
        return atob(encoded).split('').map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ (i % 256))).join('');
    } catch {
        return encoded;
    }
}

const rateLimiter = {
    calls: [],
    maxCalls: 10,
    timeWindow: 60000,
    canMakeCall() {
        const now = Date.now();
        this.calls = this.calls.filter(time => now - time < this.timeWindow);
        return this.calls.length < this.maxCalls;
    },
    recordCall() {
        this.calls.push(Date.now());
    }
};

const DEFAULT_MODELS = {
    huggingface: 'Qwen/Qwen2.5-7B-Instruct',
    openai: 'gpt-4o-mini',
    anthropic: 'claude-sonnet-4-20250514',
    local: 'llama3.2'
};

let aiConfig = {
    provider: localStorage.getItem('ai_provider') || 'huggingface',
    apiKey: decodeKey(localStorage.getItem('ai_api_key_enc')) || '',
    localUrl: localStorage.getItem('ai_local_url') || 'http://localhost:11434',
    model: localStorage.getItem('ai_model') || ''
};

const LOCAL_STYLE_PRESETS = {
    'make it elegant and classic': {
        changes: { frameMaterial: 'metal-gold', matColor: '#ffffff', qrBorderColor: '#ffd700', borderSize: 2 },
        reply: 'Applied Elegant & Classic preset: Gold Metal frame, White mat board, Gold QR border, 2" border.'
    },
    'make it modern and minimalist': {
        changes: { frameMaterial: 'metal-black', matColor: '#ffffff', qrBorderColor: '#000000', borderSize: 1 },
        reply: 'Applied Modern & Minimal preset: Black Metal frame, White mat board, Black QR border, 1" border.'
    },
    'make it bold and vibrant': {
        changes: { frameMaterial: 'metal-gold', matColor: '#4169e1', qrBorderColor: '#ff0000', borderSize: 2 },
        reply: 'Applied Bold & Vibrant preset: Gold Metal frame, Royal Blue mat board, Red QR border, 2" border.'
    },
    'vintage gallery style': {
        changes: { frameMaterial: 'wood-walnut', matColor: '#f5f5dc', qrBorderColor: '#cd7f32', borderSize: 3 },
        reply: 'Applied Vintage Gallery preset: Walnut Wood frame, Cream mat board, Bronze QR border, 3" border.'
    }
};

function initializeAIAssistant() {
    document.getElementById('configureApiBtn')?.addEventListener('click', toggleApiConfig);
    document.getElementById('saveApiConfigBtn')?.addEventListener('click', saveApiConfig);
    document.getElementById('sendChatBtn')?.addEventListener('click', sendChatMessage);
    document.getElementById('apiProvider')?.addEventListener('change', updateApiConfigVisibility);

    document.querySelectorAll('.quick-prompt-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const prompt = btn.dataset.prompt;
            if (prompt) {
                document.getElementById('chatInput').value = prompt;
                sendChatMessage();
            }
        });
    });

    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendChatMessage();
            }
        });
    }
}

function toggleApiConfig() {
    const panel = document.getElementById('apiConfigPanel');
    if (!panel) return;
    panel.classList.toggle('hidden');

    const providerEl = document.getElementById('apiProvider');
    const keyEl = document.getElementById('apiKey');
    const urlEl = document.getElementById('localUrl');
    const modelEl = document.getElementById('apiModel');

    if (providerEl) providerEl.value = aiConfig.provider;
    if (keyEl) keyEl.value = aiConfig.apiKey;
    if (urlEl) urlEl.value = aiConfig.localUrl;
    if (modelEl) modelEl.value = aiConfig.model;

    updateApiConfigVisibility();
}

function saveApiConfig() {
    aiConfig.provider = document.getElementById('apiProvider')?.value || 'huggingface';
    aiConfig.apiKey = (document.getElementById('apiKey')?.value || '').trim();
    aiConfig.localUrl = (document.getElementById('localUrl')?.value || 'http://localhost:11434').trim().replace(/\/+$/, '');
    aiConfig.model = (document.getElementById('apiModel')?.value || '').trim();

    localStorage.setItem('ai_provider', aiConfig.provider);
    localStorage.setItem('ai_api_key_enc', encodeKey(aiConfig.apiKey));
    localStorage.setItem('ai_local_url', aiConfig.localUrl);
    localStorage.setItem('ai_model', aiConfig.model);
    localStorage.removeItem('ai_api_key');

    addChatMessage('assistant', `Configuration saved (${aiConfig.provider}). Ready for AI frame commands!`);
    document.getElementById('apiConfigPanel')?.classList.add('hidden');
}

function updateApiConfigVisibility() {
    const provider = document.getElementById('apiProvider')?.value || 'huggingface';
    const apiKeyGroup = document.getElementById('apiKeyGroup');
    const localUrlGroup = document.getElementById('localUrlGroup');
    const apiKeyInput = document.getElementById('apiKey');
    const apiKeyHelp = document.getElementById('apiKeyHelp');
    const apiModel = document.getElementById('apiModel');

    if (apiModel) {
        apiModel.placeholder = `Default: ${DEFAULT_MODELS[provider] || ''}`;
    }

    if (provider === 'local') {
        apiKeyGroup?.classList.add('hidden');
        localUrlGroup?.classList.remove('hidden');
    } else {
        apiKeyGroup?.classList.remove('hidden');
        localUrlGroup?.classList.add('hidden');
        if (apiKeyInput) {
            apiKeyInput.placeholder = provider === 'huggingface' ? 'hf_...' : 'sk-...';
        }
        if (apiKeyHelp) {
            apiKeyHelp.textContent = provider === 'huggingface'
                ? 'Requires your own free Hugging Face token (huggingface.co/settings/tokens). Stored locally in your browser.'
                : 'Your key is stored locally in your browser and sent directly to the selected provider.';
        }
    }
}

async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    // Instant offline handling for quick style presets
    const preset = LOCAL_STYLE_PRESETS[message.toLowerCase()];
    if (preset) {
        addChatMessage('user', message);
        input.value = '';
        await applyFrameChanges(preset.changes);
        addChatMessage('assistant', preset.reply);
        return;
    }

    const requiresApiKey = aiConfig.provider !== 'local';
    if (requiresApiKey && !aiConfig.apiKey) {
        addChatMessage('error', `Please add your ${aiConfig.provider} API key via "Configure API" above (or use the Quick Style Presets below without an API key).`);
        return;
    }

    if (!rateLimiter.canMakeCall()) {
        addChatMessage('error', 'Rate limit exceeded (10 requests/minute). Please wait a moment and try again.');
        return;
    }

    rateLimiter.recordCall();
    addChatMessage('user', message);
    input.value = '';
    setChatLoading(true);

    try {
        const response = await callLLM(message);
        const changes = parseAIResponse(response);
        await applyFrameChanges(changes);

        // Display only the friendly RESPONSE part if present
        const responseMatch = response.match(/RESPONSE:\s*([\s\S]+)$/i);
        addChatMessage('assistant', responseMatch ? responseMatch[1].trim() : response);
    } catch (error) {
        addChatMessage('error', `Error: ${error.message}`);
    } finally {
        setChatLoading(false);
    }
}

function addChatMessage(type, content) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;

    const label = document.createElement('strong');
    label.textContent = type === 'user' ? 'You: ' : type === 'assistant' ? 'AI Assistant: ' : 'Error: ';
    messageDiv.appendChild(label);

    const lines = String(content).split('\n');
    lines.forEach((line, idx) => {
        if (idx > 0) messageDiv.appendChild(document.createElement('br'));
        messageDiv.appendChild(document.createTextNode(line));
    });

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function setChatLoading(loading) {
    document.getElementById('sendBtnText')?.classList.toggle('hidden', loading);
    document.getElementById('sendBtnLoader')?.classList.toggle('hidden', !loading);
    const btn = document.getElementById('sendChatBtn');
    if (btn) btn.disabled = loading;
}

async function callLLM(userMessage) {
    const systemPrompt = `You are an AI assistant helping users customize their NFT frames.

Current frame settings:
- Print Size: ${state.selectedSize.width}" x ${state.selectedSize.height}"
- Border Size: ${state.borderSize}"
- Frame Material: ${state.frameMaterial}
- Mat Board Color: ${state.matColor}
- QR Position: ${state.qrPosition}
- QR Size: ${state.qrSize}
- QR Border Color: ${state.qrBorderColor}
- QR Border Width: ${state.qrBorderWidth}

Available options:
- Print Sizes: 4x6, 5x7, 8x10, 11x14, 12x16, 16x20, 18x24, 24x36, 30x40, 40x20, 20x40 (inches)
- Border Sizes: 0.5, 1, 2, 3, 4 (inches)
- Frame Materials: wood-black, wood-walnut, wood-oak, metal-gold, metal-silver, metal-bronze, metal-black, match-mat
- Mat Colors: #ffffff (white), #f5f5dc (cream), #000000 (black), #2c2c2c (charcoal), #8b4513 (brown), #4169e1 (royal blue), #dc143c (crimson)
- QR Positions: bottom-left, bottom-center, bottom-right
- QR Sizes: small, medium, large
- QR Border Colors: #ffd700 (gold), #c0c0c0 (silver), #000000 (black), #ffffff (white), #cd7f32 (bronze), #ff0000 (red), #0000ff (blue), match-mat
- QR Border Widths: 0.05 (thin), 0.1 (standard), 0.15 (medium), 0.2 (thick)

When the user asks to change settings, respond with ONLY the changed keys in a single-line JSON object prefixed by CHANGES:, followed by a short friendly explanation prefixed by RESPONSE:.

Format:
CHANGES: {"printWidth": 16, "printHeight": 20, "borderSize": 2, "frameMaterial": "metal-gold"}
RESPONSE: I've updated your frame to...`;

    if (aiConfig.provider === 'huggingface') {
        return await callHuggingFace(systemPrompt, userMessage);
    } else if (aiConfig.provider === 'openai') {
        return await callOpenAI(systemPrompt, userMessage);
    } else if (aiConfig.provider === 'anthropic') {
        return await callAnthropic(systemPrompt, userMessage);
    } else if (aiConfig.provider === 'local') {
        return await callOllama(systemPrompt, userMessage);
    }
    throw new Error(`Unsupported AI provider: ${aiConfig.provider}`);
}

async function callHuggingFace(systemPrompt, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.huggingface;
    const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${aiConfig.apiKey}`
        },
        body: JSON.stringify({
            model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userMessage }
            ],
            max_tokens: 400,
            temperature: 0.4
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        if (response.status === 401) {
            throw new Error('Invalid Hugging Face token. Create a token with Inference Providers permission at huggingface.co/settings/tokens.');
        }
        throw new Error(err.error?.message || err.error || `Hugging Face API error (${response.status})`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    if (!content) throw new Error('Unexpected response format from Hugging Face.');
    return content;
}

async function callOpenAI(systemPrompt, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.openai;
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${aiConfig.apiKey}`
        },
        body: JSON.stringify({
            model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userMessage }
            ],
            temperature: 0.4
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `OpenAI API error (${response.status})`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

async function callAnthropic(systemPrompt, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.anthropic;
    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': aiConfig.apiKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
            model,
            max_tokens: 1024,
            system: systemPrompt,
            messages: [{ role: 'user', content: userMessage }]
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `Anthropic API error (${response.status})`);
    }

    const data = await response.json();
    return data.content[0].text;
}

async function callOllama(systemPrompt, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.local;
    const response = await fetch(`${aiConfig.localUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model,
            prompt: `${systemPrompt}\n\nUser: ${userMessage}\nAssistant:`,
            stream: false
        })
    });

    if (!response.ok) {
        throw new Error('Ollama connection error. Make sure Ollama is running and CORS is enabled.');
    }

    const data = await response.json();
    return data.response;
}

function parseAIResponse(response) {
    const changes = {};

    // Primary path: parse structured JSON from CHANGES: {...}
    const jsonMatch = response.match(/CHANGES:\s*(\{[\s\S]*?\})/);
    if (jsonMatch) {
        try {
            const parsed = JSON.parse(jsonMatch[1]);
            if (parsed && typeof parsed === 'object') {
                return parsed; // Do NOT let keyword fallbacks overwrite valid JSON!
            }
        } catch (e) {
            console.warn('Failed to parse CHANGES JSON, falling back to regex:', e);
        }
    }

    // Fallback path: real RegExp matching (only when JSON was absent or malformed)
    const text = response.toLowerCase();

    const sizeMatch = text.match(/(\d+)\s*[x×]\s*(\d+)/);
    if (sizeMatch) {
        changes.printWidth = parseInt(sizeMatch[1], 10);
        changes.printHeight = parseInt(sizeMatch[2], 10);
    }

    const borderMatch = text.match(/border[^\d]{0,15}(\d+(?:\.\d+)?)\s*(?:inch|")/);
    if (borderMatch) {
        changes.borderSize = parseFloat(borderMatch[1]);
    }

    // Frame material (explicitly avoid confusing "qr ... gold/silver" with frame material)
    if (/\bmatch[- ]mat\b.*frame|frame.*\bmatch[- ]mat\b/.test(text)) changes.frameMaterial = 'match-mat';
    else if (/black\s*wood|wood-black/.test(text)) changes.frameMaterial = 'wood-black';
    else if (/walnut/.test(text)) changes.frameMaterial = 'wood-walnut';
    else if (/\boak\b/.test(text)) changes.frameMaterial = 'wood-oak';
    else if (/black\s*metal|metal-black/.test(text)) changes.frameMaterial = 'metal-black';
    else if (/gold\s*(?:metal|frame)|frame[^.\n]{0,20}gold/.test(text)) changes.frameMaterial = 'metal-gold';
    else if (/silver\s*(?:metal|frame)|frame[^.\n]{0,20}silver/.test(text)) changes.frameMaterial = 'metal-silver';
    else if (/bronze\s*(?:metal|frame)|frame[^.\n]{0,20}bronze/.test(text)) changes.frameMaterial = 'metal-bronze';

    // Mat color
    if (/white\s*mat|mat[^.\n]{0,15}white/.test(text)) changes.matColor = '#ffffff';
    else if (/cream/.test(text)) changes.matColor = '#f5f5dc';
    else if (/black\s*mat|mat[^.\n]{0,15}black/.test(text)) changes.matColor = '#000000';
    else if (/charcoal/.test(text)) changes.matColor = '#2c2c2c';
    else if (/brown\s*mat|mat[^.\n]{0,15}brown/.test(text)) changes.matColor = '#8b4513';
    else if (/royal\s*blue|blue\s*mat|mat[^.\n]{0,15}blue/.test(text)) changes.matColor = '#4169e1';
    else if (/crimson|red\s*mat|mat[^.\n]{0,15}red/.test(text)) changes.matColor = '#dc143c';

    // QR position
    if (/qr[^.\n]{0,30}bottom[- ]left|bottom[- ]left[^.\n]{0,30}qr/.test(text)) changes.qrPosition = 'bottom-left';
    else if (/qr[^.\n]{0,30}bottom[- ]right|bottom[- ]right[^.\n]{0,30}qr/.test(text)) changes.qrPosition = 'bottom-right';
    else if (/qr[^.\n]{0,30}(?:bottom[- ])?center|center[^.\n]{0,30}qr/.test(text)) changes.qrPosition = 'bottom-center';

    // QR size
    if (/qr[^.\n]{0,25}small|small[^.\n]{0,25}qr/.test(text)) changes.qrSize = 'small';
    else if (/qr[^.\n]{0,25}large|large[^.\n]{0,25}qr/.test(text)) changes.qrSize = 'large';
    else if (/qr[^.\n]{0,25}medium|medium[^.\n]{0,25}qr/.test(text)) changes.qrSize = 'medium';

    // QR border color
    if (/qr[^.\n]{0,30}match[- ]mat|match[- ]mat[^.\n]{0,30}qr/.test(text)) changes.qrBorderColor = 'match-mat';
    else if (/qr[^.\n]{0,30}gold|gold[^.\n]{0,30}qr/.test(text)) changes.qrBorderColor = '#ffd700';
    else if (/qr[^.\n]{0,30}silver|silver[^.\n]{0,30}qr/.test(text)) changes.qrBorderColor = '#c0c0c0';
    else if (/qr[^.\n]{0,30}white|white[^.\n]{0,30}qr/.test(text)) changes.qrBorderColor = '#ffffff';
    else if (/qr[^.\n]{0,30}black|black[^.\n]{0,30}qr/.test(text)) changes.qrBorderColor = '#000000';
    else if (/qr[^.\n]{0,30}bronze|bronze[^.\n]{0,30}qr/.test(text)) changes.qrBorderColor = '#cd7f32';

    return changes;
}

async function applyFrameChanges(changes) {
    if (!changes || typeof changes !== 'object') return [];
    const applied = [];

    const w = Number(changes.printWidth);
    const h = Number(changes.printHeight);
    if (w >= 4 && w <= 40 && h >= 4 && h <= 40) {
        state.selectedSize = { width: w, height: h };
        applied.push(`size to ${w}"×${h}"`);
    }

    if (changes.borderSize !== undefined && VALID_BORDER_SIZES.has(Number(changes.borderSize))) {
        state.borderSize = Number(changes.borderSize);
        applied.push(`border to ${state.borderSize}"`);
    }

    if (VALID_FRAME_MATERIALS.has(changes.frameMaterial)) {
        state.frameMaterial = changes.frameMaterial;
        applied.push(`frame material to ${changes.frameMaterial}`);
    }

    if (VALID_MAT_COLORS.has(String(changes.matColor || '').toLowerCase())) {
        state.matColor = changes.matColor.toLowerCase();
        applied.push('mat board color');
    }

    if (VALID_QR_POSITIONS.has(changes.qrPosition)) {
        state.qrPosition = changes.qrPosition;
        applied.push(`QR position to ${changes.qrPosition}`);
    }

    if (VALID_QR_SIZES.has(changes.qrSize)) {
        state.qrSize = changes.qrSize;
        applied.push(`QR size to ${changes.qrSize}`);
    }

    if (VALID_QR_BORDER_COLORS.has(String(changes.qrBorderColor || '').toLowerCase())) {
        state.qrBorderColor = changes.qrBorderColor.toLowerCase();
        applied.push('QR border color');
    }

    if (changes.qrBorderWidth !== undefined && VALID_QR_BORDER_WIDTHS.has(Number(changes.qrBorderWidth))) {
        state.qrBorderWidth = Number(changes.qrBorderWidth);
        applied.push('QR border width');
    }

    syncUIWithState();

    if (state.nftData && applied.length > 0) {
        await generatePreview();
    }

    return applied;
}

// ==================== OWNERSHIP PROOF ====================

function buildCanonicalProofMessage({ network, contract, tokenId, timestamp }) {
    return [
        'NFT Frame Studio Ownership Proof',
        `Network: ${network}`,
        `Contract: ${contract}`,
        `Token ID: ${tokenId}`,
        `Timestamp: ${timestamp}`
    ].join('\n');
}

function connectWalletAndSign() {
    if (!state.nftData || state.nftData.isCustomImage) {
        showError('Please load an on-chain NFT first before signing ownership proof.');
        return;
    }
    showWalletModal();
}

function showWalletModal() {
    const modal = document.getElementById('walletPickerModal');
    const wcInput = document.getElementById('walletConnectProjectIdInput');
    if (wcInput) wcInput.value = localStorage.getItem('wc_project_id') || '';
    if (modal) modal.style.display = 'flex';
}

function closeWalletModal() {
    const modal = document.getElementById('walletPickerModal');
    if (modal) modal.style.display = 'none';
}

function closeWcQrModal() {
    const modal = document.getElementById('wcQrModal');
    if (modal) modal.style.display = 'none';
    if (window._wcProvider) {
        try { window._wcProvider.disconnect(); } catch (_) {}
        window._wcProvider = null;
    }
}

async function walletPickerSelect(option) {
    const wcInput = document.getElementById('walletConnectProjectIdInput');
    if (wcInput && wcInput.value.trim()) {
        localStorage.setItem('wc_project_id', wcInput.value.trim());
    }

    closeWalletModal();
    const btn = document.getElementById('connectWalletBtn');
    const originalText = btn.textContent;
    btn.disabled = true;

    try {
        switch (option) {
            case 'browser':
                await connectWithBrowserWallet(btn, originalText);
                break;
            case 'coinbase':
                await connectWithCoinbaseWallet(btn, originalText);
                break;
            case 'walletconnect':
                await connectWithWalletConnect(btn, originalText);
                break;
        }
    } catch (error) {
        console.error('Wallet connection error:', error);
        if (error.code === 4001 || error.message?.includes('User rejected')) {
            showError('Signature rejected. Please approve the signature request in your wallet.');
        } else {
            showError('Failed to connect wallet: ' + error.message);
        }
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

async function connectWithBrowserWallet(btn, originalText) {
    if (!window.ethereum) {
        throw new Error('No Ethereum wallet detected. Please install MetaMask or another Web3 wallet extension.');
    }
    btn.textContent = '⏳ Connecting wallet…';
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    await doSignMessage(window.ethereum, accounts[0], btn, originalText);
}

async function connectWithCoinbaseWallet(btn, originalText) {
    if (typeof CoinbaseWalletSDK === 'undefined') {
        throw new Error('Coinbase Wallet SDK failed to load. Please refresh the page and try again.');
    }
    btn.textContent = '⏳ Opening Coinbase Wallet…';

    const netConfig = METADATA_STANDARDS[state.network] || METADATA_STANDARDS.ethereum;
    const sdk = new CoinbaseWalletSDK({
        appName: 'NFT Frame Studio',
        appLogoUrl: window.location.origin + '/favicon.ico'
    });
    const ethereum = sdk.makeWeb3Provider(netConfig.rpcUrls[0], netConfig.chainId);
    const accounts = await ethereum.enable();
    await doSignMessage(ethereum, accounts[0], btn, originalText);
}

async function connectWithWalletConnect(btn, originalText) {
    const WCProvider =
        window.WalletConnectEthereumProvider ||
        (window.WalletConnectProvider && window.WalletConnectProvider.default) ||
        window.EthereumProvider;

    if (!WCProvider) {
        throw new Error('WalletConnect library failed to load. Please refresh the page and try again.');
    }

    const projectId = (localStorage.getItem('wc_project_id') || '').trim();
    if (!projectId) {
        showError('WalletConnect requires a free Project ID from cloud.walletconnect.com. Paste it in the Wallet Picker modal and try again.');
        btn.textContent = originalText;
        btn.disabled = false;
        return;
    }

    btn.textContent = '⏳ Preparing WalletConnect…';
    const netConfig = METADATA_STANDARDS[state.network] || METADATA_STANDARDS.ethereum;

    const provider = await WCProvider.init({
        projectId,
        chains: [netConfig.chainId],
        showQrModal: false,
        metadata: {
            name: 'NFT Frame Studio',
            description: 'Create custom frames for your NFTs',
            url: window.location.origin,
            icons: []
        }
    });

    window._wcProvider = provider;

    provider.on('display_uri', (uri) => {
        showWcQrCode(uri, 'Connect with WalletConnect');
    });

    provider.on('connect', () => {
        const statusEl = document.getElementById('wcQrStatus');
        if (statusEl) statusEl.textContent = '✓ Connected! Check your wallet to approve the signature…';
    });

    btn.textContent = '⏳ Waiting for wallet…';
    await provider.connect();
    closeWcQrModal();

    const accounts = provider.accounts;
    if (!accounts || accounts.length === 0) throw new Error('No accounts returned from WalletConnect.');

    await doSignMessage(provider, accounts[0], btn, originalText);
    window._wcProvider = null;
}

function showWcQrCode(uri, title) {
    const modal = document.getElementById('wcQrModal');
    const container = document.getElementById('wcQrContainer');
    document.getElementById('wcQrTitle').textContent = title;
    document.getElementById('wcQrStatus').textContent = 'Waiting for wallet to connect…';
    container.replaceChildren();

    new QRCode(container, {
        text: uri,
        width: 240,
        height: 240,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });

    modal.style.display = 'flex';
}

async function doSignMessage(provider, userAddress, btn) {
    btn.textContent = '✍️ Waiting for signature…';

    const timestamp = new Date().toISOString();
    const message = buildCanonicalProofMessage({
        network: state.network,
        contract: state.contractAddress,
        tokenId: state.tokenId,
        timestamp
    });

    const signature = await provider.request({
        method: 'personal_sign',
        params: [message, userAddress]
    });

    state.ownershipProof = {
        address: userAddress,
        signature,
        timestamp,
        message,
        network: state.network,
        nftContract: state.contractAddress,
        nftTokenId: state.tokenId
    };

    const statusDiv = document.getElementById('ownershipProofStatus');
    const detailsSpan = document.getElementById('proofDetails');
    statusDiv?.classList.remove('hidden');
    if (detailsSpan) {
        detailsSpan.textContent = `Signed by: ${userAddress.substring(0, 6)}…${userAddress.substring(38)} on ${new Date(timestamp).toLocaleString()}`;
    }

    btn.textContent = '✅ Proof Added — Click to Re-sign';
    btn.disabled = false;

    addChatMessage('assistant', '✓ Ownership proof signed! Both the preview and high-res download QR code now embed your verifiable proof.');
    await generatePreview();
}

function generateQRCodeUrl() {
    if (!state.nftData) return '';

    if (state.nftData.isCustomImage) {
        return state.nftData.customQrUrl || '';
    }

    const basePath = window.location.pathname.replace(/[^/]*$/, '');
    const baseUrl = `${window.location.origin}${basePath}verify.html`;

    // Compact v1 proof URL (~250 chars instead of ~850 chars) so print QR codes remain crisp & scannable
    if (state.ownershipProof) {
        const params = new URLSearchParams({
            v: '1',
            n: state.ownershipProof.network,
            c: state.ownershipProof.nftContract,
            t: state.ownershipProof.nftTokenId,
            a: state.ownershipProof.address,
            ts: state.ownershipProof.timestamp,
            s: state.ownershipProof.signature
        });
        return `${baseUrl}?${params.toString()}`;
    }

    const netConfig = METADATA_STANDARDS[state.network] || METADATA_STANDARDS.ethereum;
    return `${netConfig.explorer}/token/${encodeURIComponent(state.contractAddress)}?a=${encodeURIComponent(state.tokenId)}`;
}

// ==================== IPFS UPLOAD (USER-SUPPLIED PINATA JWT) ====================

function handleIpfsUploadClick() {
    const savedJwt = decodeKey(localStorage.getItem('pinata_jwt_enc') || '');
    const panel = document.getElementById('ipfsConfigPanel');
    const jwtInput = document.getElementById('pinataJwt');
    if (jwtInput) jwtInput.value = savedJwt;

    if (!savedJwt) {
        panel?.classList.remove('hidden');
        jwtInput?.focus();
        return;
    }

    uploadToIPFS(savedJwt);
}

function savePinataAndUpload() {
    const jwt = (document.getElementById('pinataJwt')?.value || '').trim();
    if (!jwt) {
        showError('Please enter your Pinata JWT to upload to IPFS.');
        return;
    }
    localStorage.setItem('pinata_jwt_enc', encodeKey(jwt));
    document.getElementById('ipfsConfigPanel')?.classList.add('hidden');
    uploadToIPFS(jwt);
}

async function uploadToIPFS(pinataJwt) {
    if (!state.nftData) {
        showError('Please load an NFT or image first.');
        return;
    }

    const uploadBtn = document.getElementById('uploadIpfsBtn');
    const ipfsResult = document.getElementById('ipfsResult');

    try {
        hideError();
        uploadBtn.textContent = '⏳ Rendering & Uploading…';
        uploadBtn.disabled = true;
        ipfsResult?.classList.add('hidden');

        // Render clean, non-tainted high-res PNG for IPFS
        const exportCanvas = document.createElement('canvas');
        const loaded = await loadImageCORSSafe(state.nftData.image);
        try {
            await renderFrameToCanvas(exportCanvas, loaded.img, state.exportDpi);
        } finally {
            loaded.revoke();
        }

        const blob = await new Promise((resolve, reject) => {
            exportCanvas.toBlob(b => (b ? resolve(b) : reject(new Error('Failed to encode PNG'))), 'image/png');
        });

        const formData = new FormData();
        formData.append('file', blob, 'nft-frame.png');

        const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
            method: 'POST',
            headers: { Authorization: `Bearer ${pinataJwt}` },
            body: formData
        });

        if (!response.ok) {
            const errText = await response.text().catch(() => response.statusText);
            throw new Error(`Pinata upload failed (${response.status}): ${errText}`);
        }

        const data = await response.json();
        const cid = data.IpfsHash;
        if (!cid) throw new Error('No IPFS hash returned by Pinata.');

        const ipfsUrl = `https://gateway.pinata.cloud/ipfs/${encodeURIComponent(cid)}`;
        const linkEl = document.getElementById('ipfsLink');
        if (linkEl) {
            linkEl.href = ipfsUrl;
            linkEl.textContent = ipfsUrl;
        }
        ipfsResult?.classList.remove('hidden');

        uploadBtn.textContent = '✅ Uploaded!';
        setTimeout(() => {
            uploadBtn.textContent = '📤 Upload to IPFS (Pinata)';
            uploadBtn.disabled = false;
        }, 3000);
    } catch (error) {
        console.error('IPFS upload error:', error);
        showError('Failed to upload to IPFS: ' + error.message);
        uploadBtn.textContent = '📤 Upload to IPFS (Pinata)';
        uploadBtn.disabled = false;
    }
}

function copyIPFSLink() {
    const ipfsLink = document.getElementById('ipfsLink')?.textContent || '';
    const copyBtn = document.getElementById('copyIpfsBtn');
    if (!ipfsLink) return;

    navigator.clipboard.writeText(ipfsLink).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        showError('Failed to copy link.');
    });
}
