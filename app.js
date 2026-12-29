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

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;
const BORDER_STEPS = [0.5, 1, 2, 3, 4];
const QR_SIZE_STEPS = ['small', 'medium', 'large'];

const VALID_FRAME_MATERIALS = new Set([
    'wood-black', 'wood-walnut', 'wood-oak',
    'metal-gold', 'metal-silver', 'metal-bronze', 'metal-black', 'match-mat'
]);
const VALID_QR_POSITIONS = new Set(['bottom-left', 'bottom-center', 'bottom-right']);
const VALID_QR_SIZES = new Set(QR_SIZE_STEPS);
const VALID_QR_BORDER_WIDTHS = new Set([0.05, 0.1, 0.15, 0.2]);
const VALID_BORDER_SIZES = new Set(BORDER_STEPS);
const VALID_EXPORT_STYLES = new Set(['flat', 'textured']);

const MATERIAL_LABELS = {
    'wood-black': 'Black Wood',
    'wood-walnut': 'Walnut',
    'wood-oak': 'Oak',
    'metal-gold': 'Gold Metal',
    'metal-silver': 'Silver Metal',
    'metal-bronze': 'Bronze Metal',
    'metal-black': 'Black Metal',
    'match-mat': 'Match Mat'
};

const POPULAR_COLLECTIONS = [
    {
        name: 'Bored Ape Yacht Club',
        contract: '0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D',
        network: 'ethereum',
        icon: '🐵',
        description: 'The iconic BAYC collection',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '8817', badge: '⭐ Gold Fur' },
            { id: '2087', badge: '⭐ Trippy Fur' },
            { id: '3749', badge: '⭐ Captain' },
            { id: '1', badge: '⭐ #1' },
            { id: '7537', badge: '⭐ Iconic' },
            { id: '4580', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'CryptoPunks',
        contract: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB',
        network: 'ethereum',
        icon: '👾',
        description: 'The original on-chain NFT collection',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '5822', badge: '⭐ Alien' },
            { id: '7523', badge: '⭐ Alien' },
            { id: '3100', badge: '⭐ Alien' },
            { id: '7804', badge: '⭐ Alien' },
            { id: '4156', badge: '⭐ Ape' },
            { id: '8857', badge: '⭐ Zombie' },
            { id: '5217', badge: '⭐ Ape' },
            { id: '2140', badge: '⭐ Ape' }
        ]
    },
    {
        name: 'Mutant Ape Yacht Club',
        contract: '0x60E4d786628Fea6478F785A6d7e704777c86a7c6',
        network: 'ethereum',
        icon: '🧬',
        description: 'BAYC mutant serum collection',
        maxTokenId: 19999,
        featuredTokens: [
            { id: '30002', badge: '⭐ Mega' },
            { id: '4849', badge: '⭐ Featured' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Azuki',
        contract: '0xED5AF388653567Af2F388E6224dC7C4b3241C544',
        network: 'ethereum',
        icon: '🎴',
        description: 'Anime-inspired avatar collection',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '9605', badge: '⭐ Spirit' },
            { id: '40', badge: '⭐ Iconic' },
            { id: '1', badge: '⭐ #1' },
            { id: '2152', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Azuki Elementals',
        contract: '0xB6a37b5d14D502c3Ab0Ae6f3a0E058BC9517786e',
        network: 'ethereum',
        icon: '⚡',
        description: 'Azuki Elementals collection',
        maxTokenId: 19999,
        featuredTokens: [
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' },
            { id: '777', badge: '⭐ Featured' },
            { id: '1337', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Doodles',
        contract: '0x8a90CAb2b38dba80c64b7734e58Ee1dB38B8992e',
        network: 'ethereum',
        icon: '✏️',
        description: 'Colorful hand-drawn characters',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '6914', badge: '⭐ Gold Ape' },
            { id: '2238', badge: '⭐ Alien' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Clone X',
        contract: '0x49cF6f5d44E70224e2E23fDcdd2C053F30aDA28B',
        network: 'ethereum',
        icon: '🤖',
        description: 'RTFKT Studios avatar collection',
        maxTokenId: 19999,
        featuredTokens: [
            { id: '4594', badge: '⭐ Murakami' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' },
            { id: '888', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Moonbirds',
        contract: '0x23581767a106ae21c074b2276D25e5C3e136a68b',
        network: 'ethereum',
        icon: '🦉',
        description: 'Proof Collective NFT',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '2642', badge: '⭐ Cosmic' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' },
            { id: '777', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Pudgy Penguins',
        contract: '0xBd3531dA5CF5857e7CfAA92426877b022e612cf8',
        network: 'ethereum',
        icon: '🐧',
        description: 'Adorable penguin collection',
        maxTokenId: 8887,
        featuredTokens: [
            { id: '6873', badge: '⭐ Left-Facing' },
            { id: '1', badge: '⭐ #1' },
            { id: '888', badge: '⭐ Featured' },
            { id: '3950', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'World of Women',
        contract: '0xe785E82358879F061BC3dcAC6f0444462D4b5330',
        network: 'ethereum',
        icon: '👩',
        description: 'Diverse and powerful women',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '5672', badge: '⭐ Iconic' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Cool Cats',
        contract: '0x1A92f7381B9F03921564a437210bB9396471050C',
        network: 'ethereum',
        icon: '😺',
        description: 'Cool cat avatar collection',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '1490', badge: '⭐ Iconic' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'VeeFriends',
        contract: '0xa3AEe8BcE55BEeA1951EF834B99f3Ac60d1ABeeB',
        network: 'ethereum',
        icon: '🦄',
        description: 'Gary Vee\'s NFT collection',
        maxTokenId: 10254,
        featuredTokens: [
            { id: '1', badge: '⭐ #1' },
            { id: '42', badge: '⭐ Featured' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Meebits',
        contract: '0x7Bd29408f11D2bFC23c34f18275bBf23bB716Bc7',
        network: 'ethereum',
        icon: '🧊',
        description: '3D voxel characters by Larva Labs',
        maxTokenId: 19999,
        featuredTokens: [
            { id: '17522', badge: '⭐ Dissected' },
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'The Sandbox LAND',
        contract: '0x50f5474724e0Ee42D9a4e711ccFB275809Fd6d4a',
        network: 'ethereum',
        icon: '🏝️',
        description: 'Virtual real estate NFTs',
        maxTokenId: 50000,
        featuredTokens: [
            { id: '1', badge: '⭐ Featured' },
            { id: '100', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Art Blocks Curated',
        contract: '0xa7d8d9ef8D8Ce8992Df33D8b8CF4Aebabd5bD270',
        network: 'ethereum',
        icon: '🎨',
        description: 'Generative art collection',
        maxTokenId: 78000999,
        sparseIds: true,
        featuredTokens: [
            { id: '78000313', badge: '⭐ Fidenza' },
            { id: '78000000', badge: '⭐ Fidenza #0' },
            { id: '13000109', badge: '⭐ Ringers' }
        ]
    },
    {
        name: 'Otherdeed for Otherside',
        contract: '0x34d85c9CDeB23FA97cb08333b511ac86E1C4E258',
        network: 'ethereum',
        icon: '🗺️',
        description: 'Yuga Labs metaverse land',
        maxTokenId: 99999,
        featuredTokens: [
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' },
            { id: '1000', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Milady Maker',
        contract: '0x5Af0D9827E0c53E4799BB226655A1de152A425a5',
        network: 'ethereum',
        icon: '🎀',
        description: 'Neochibi PFP collection by Remilia',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '1', badge: '⭐ #1' },
            { id: '100', badge: '⭐ Featured' },
            { id: '333', badge: '⭐ Featured' },
            { id: '777', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Lil Pudgys',
        contract: '0x524cAB2ec69124574082676e6F654a18df49A048',
        network: 'ethereum',
        icon: '🐣',
        description: 'Pudgy Penguins companion collection',
        maxTokenId: 22221,
        featuredTokens: [
            { id: '1', badge: '⭐ #1' },
            { id: '50', badge: '⭐ Featured' },
            { id: '777', badge: '⭐ Featured' },
            { id: '8888', badge: '⭐ Featured' }
        ]
    },
    {
        name: 'Chromie Squiggle',
        contract: '0x059EDD72Cd353dF5106D2B9cC5ab83a52287aC3a',
        network: 'ethereum',
        icon: '🌈',
        description: 'Snowfro generative art (Art Blocks #0)',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '5952', badge: '⭐ Bold' },
            { id: '9352', badge: '⭐ Pipe' },
            { id: '4484', badge: '⭐ Fuzzy' },
            { id: '1067', badge: '⭐ Bold' }
        ]
    },
    {
        name: 'BasePaint',
        contract: '0xba5e05cb26b78eda3a2f8e3b3814726305dcac83',
        network: 'base',
        icon: '🖌️',
        description: 'Daily collaborative onchain pixel art on Base',
        maxTokenId: 1200,
        featuredTokens: [
            { id: '1', badge: '⭐ Day #1' },
            { id: '2', badge: '⭐ Day #2' },
            { id: '100', badge: '⭐ Day #100' },
            { id: '365', badge: '⭐ Year 1' }
        ]
    },
    {
        name: 'Based Fellas',
        contract: '0x217ec1ac929a17481446a76ff9b95b9a64f298cf',
        network: 'base',
        icon: '🕶️',
        description: 'Trending Base-native PFP collection',
        maxTokenId: 9999,
        featuredTokens: [
            { id: '8346', badge: '⭐ Featured' },
            { id: '7393', badge: '⭐ Monocle' },
            { id: '8028', badge: '⭐ Gold Jacket' },
            { id: '3392', badge: '⭐ GM Beanie' }
        ]
    },
    {
        name: 'Courtyard.io',
        contract: '0x251BE3A17Af4892035C37ebf5890F4a4D889dcAD',
        network: 'polygon',
        icon: '🃏',
        description: 'Tokenized graded trading cards & RWA on Polygon',
        sparseIds: true,
        featuredTokens: [
            { id: '21018525411220619561976067813528342165685373565649984533022749630766403097008', badge: '⭐ Vaulted' },
            { id: '41588887736460681754595032779316734285459301928108858725441537435396748084388', badge: '⭐ Vaulted' },
            { id: '23846320450321480613367819605316377181792064828005960354032872377189709015919', badge: '⭐ Vaulted' }
        ]
    }
];

const ICONIC_TOP_NFTS = [
    { label: '🐵 BAYC #8817', contract: '0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D', tokenId: '8817', network: 'ethereum' },
    { label: '👾 CryptoPunk #5822', contract: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB', tokenId: '5822', network: 'ethereum' },
    { label: '🎴 Azuki #9605', contract: '0xED5AF388653567Af2F388E6224dC7C4b3241C544', tokenId: '9605', network: 'ethereum' },
    { label: '🐧 Pudgy #6873', contract: '0xBd3531dA5CF5857e7CfAA92426877b022e612cf8', tokenId: '6873', network: 'ethereum' },
    { label: '🎀 Milady #1', contract: '0x5Af0D9827E0c53E4799BB226655A1de152A425a5', tokenId: '1', network: 'ethereum' },
    { label: '🌈 Squiggle #5952', contract: '0x059EDD72Cd353dF5106D2B9cC5ab83a52287aC3a', tokenId: '5952', network: 'ethereum' },
    { label: '🖌️ BasePaint #1', contract: '0xba5e05cb26b78eda3a2f8e3b3814726305dcac83', tokenId: '1', network: 'base' },
    { label: '🕶️ Based Fella #8346', contract: '0x217ec1ac929a17481446a76ff9b95b9a64f298cf', tokenId: '8346', network: 'base' },
    { label: '🃏 Courtyard Card', contract: '0x251BE3A17Af4892035C37ebf5890F4a4D889dcAD', tokenId: '21018525411220619561976067813528342165685373565649984533022749630766403097008', network: 'polygon' },
    { label: '🎨 Fidenza #313', contract: '0xa7d8d9ef8D8Ce8992Df33D8b8CF4Aebabd5bD270', tokenId: '78000313', network: 'ethereum' }
];

const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
const isIOSDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);

const state = {
    nftData: null,
    selectedSize: { width: 16, height: 20 },
    borderSize: 2,
    frameMaterial: 'metal-gold',
    exportStyle: 'flat',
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
    customImageObjectUrl: null,
    artworkAnalysis: null // { palette: ['#...'], isDark, isWarm, thumbnailDataUrl }
};

let collectionsInitialized = false;
let activeCollectionChain = 'all';
const undoStack = [];
const redoStack = [];
const MAX_HISTORY = 30;
let aiChatHistory = []; // Multi-turn memory: [{ role: 'user'|'assistant', content: string }]

// ==================== UNDO / REDO HISTORY ====================

function captureFrameSnapshot() {
    return {
        selectedSize: { ...state.selectedSize },
        borderSize: state.borderSize,
        frameMaterial: state.frameMaterial,
        exportStyle: state.exportStyle,
        exportDpi: state.exportDpi,
        qrPosition: state.qrPosition,
        qrSize: state.qrSize,
        qrBorderColor: state.qrBorderColor,
        qrBorderWidth: state.qrBorderWidth,
        matColor: state.matColor
    };
}

function restoreFrameSnapshot(snap) {
    if (!snap) return;
    state.selectedSize = { ...snap.selectedSize };
    state.borderSize = snap.borderSize;
    state.frameMaterial = snap.frameMaterial;
    state.exportStyle = snap.exportStyle;
    state.exportDpi = snap.exportDpi;
    state.qrPosition = snap.qrPosition;
    state.qrSize = snap.qrSize;
    state.qrBorderColor = snap.qrBorderColor;
    state.qrBorderWidth = snap.qrBorderWidth;
    state.matColor = snap.matColor;
}

function pushUndoSnapshot(beforeSnapshot) {
    undoStack.push(beforeSnapshot);
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack.length = 0;
    updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
}

async function undoFrameChange() {
    if (undoStack.length === 0) return false;
    redoStack.push(captureFrameSnapshot());
    restoreFrameSnapshot(undoStack.pop());
    updateUndoRedoButtons();
    syncUIWithState();
    await generatePreview();
    return true;
}

async function redoFrameChange() {
    if (redoStack.length === 0) return false;
    undoStack.push(captureFrameSnapshot());
    restoreFrameSnapshot(redoStack.pop());
    updateUndoRedoButtons();
    syncUIWithState();
    await generatePreview();
    return true;
}

function computeDiffChips(before, after) {
    const chips = [];
    if (before.selectedSize.width !== after.selectedSize.width || before.selectedSize.height !== after.selectedSize.height) {
        chips.push(`Size: ${before.selectedSize.width}×${before.selectedSize.height} → ${after.selectedSize.width}×${after.selectedSize.height}"`);
    }
    if (before.borderSize !== after.borderSize) {
        chips.push(`Border: ${before.borderSize}" → ${after.borderSize}"`);
    }
    if (before.frameMaterial !== after.frameMaterial) {
        chips.push(`Frame: ${MATERIAL_LABELS[before.frameMaterial] || before.frameMaterial} → ${MATERIAL_LABELS[after.frameMaterial] || after.frameMaterial}`);
    }
    if (before.exportStyle !== after.exportStyle) {
        chips.push(`Finish: ${before.exportStyle} → ${after.exportStyle}`);
    }
    if (before.matColor.toLowerCase() !== after.matColor.toLowerCase()) {
        chips.push(`Mat: ${before.matColor} → ${after.matColor}`);
    }
    if (before.qrPosition !== after.qrPosition) {
        chips.push(`QR Pos: ${after.qrPosition}`);
    }
    if (before.qrSize !== after.qrSize) {
        chips.push(`QR Size: ${after.qrSize}`);
    }
    if (before.qrBorderColor.toLowerCase() !== after.qrBorderColor.toLowerCase()) {
        chips.push(`QR Border: ${after.qrBorderColor}`);
    }
    if (before.qrBorderWidth !== after.qrBorderWidth) {
        chips.push(`QR Width: ${after.qrBorderWidth}`);
    }
    if (before.exportDpi !== after.exportDpi) {
        chips.push(`DPI: ${after.exportDpi}`);
    }
    return chips;
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    initializeAIAssistant();
    initializeCollections();
    syncUIWithState();
    updateUndoRedoButtons();
    updateAiModeBadge();

    if (typeof ethers === 'undefined') {
        showError('Failed to load ethers.js library. Please refresh the page.');
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWalletModal();
            closeWcQrModal();
        }
        // Ctrl/Cmd+Z for Undo when not typing in an input
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
            e.preventDefault();
            if (e.shiftKey) redoFrameChange();
            else undoFrameChange();
        }
    });

    document.getElementById('walletPickerModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeWalletModal();
    });

    document.getElementById('wcQrModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeWcQrModal();
    });
});

function switchTab(targetTab) {
    document.querySelectorAll('.tab-btn').forEach(b => {
        const isActive = b.dataset.tab === targetTab;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
    document.getElementById(`${targetTab}-tab`)?.classList.remove('hidden');
}

function switchStudioTab(targetTab) {
    document.querySelectorAll('.studio-tab-btn').forEach(b => {
        const isActive = b.dataset.studioTab === targetTab;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.studio-tab-content').forEach(content => content.classList.add('hidden'));
    document.getElementById(`studio-${targetTab}-tab`)?.classList.remove('hidden');
}

function mutateFrameWithHistory(mutator) {
    const before = captureFrameSnapshot();
    mutator();
    const after = captureFrameSnapshot();
    if (computeDiffChips(before, after).length > 0) {
        pushUndoSnapshot(before);
    }
    syncUIWithState();
    generatePreview();
}

function initializeEventListeners() {
    // Step 1 Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => switchTab(e.currentTarget.dataset.tab));
    });

    // Studio Left Panel Tabs
    document.querySelectorAll('.studio-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => switchStudioTab(e.currentTarget.dataset.studioTab));
    });

    // Load buttons
    document.getElementById('loadNftBtn')?.addEventListener('click', () => loadNFT());
    document.getElementById('loadWalletBtn')?.addEventListener('click', loadWalletNFTs);
    document.getElementById('loadCustomImageBtn')?.addEventListener('click', loadCustomImage);

    // Undo / Redo
    document.getElementById('undoBtn')?.addEventListener('click', undoFrameChange);
    document.getElementById('redoBtn')?.addEventListener('click', redoFrameChange);

    // Auto-Match & Suggest 3 Looks
    document.getElementById('autoMatchBtn')?.addEventListener('click', () => runAutoMatchArtwork(true));
    document.getElementById('suggestThreeBtn')?.addEventListener('click', () => runAutoMatchArtwork(false));

    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.currentTarget;
            mutateFrameWithHistory(() => {
                state.selectedSize = {
                    width: parseInt(target.dataset.width, 10),
                    height: parseInt(target.dataset.height, 10)
                };
            });
        });
    });

    // Border size
    document.querySelectorAll('[data-border]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = parseFloat(e.currentTarget.dataset.border);
            mutateFrameWithHistory(() => { state.borderSize = val; });
        });
    });

    // Frame material
    document.querySelectorAll('[data-material]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.dataset.material;
            mutateFrameWithHistory(() => { state.frameMaterial = val; });
        });
    });

    // Export frame finish
    document.querySelectorAll('[data-export-style]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.dataset.exportStyle;
            mutateFrameWithHistory(() => { state.exportStyle = val; });
        });
    });

    // Export DPI
    document.querySelectorAll('[data-export-dpi]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = parseInt(e.currentTarget.dataset.exportDpi, 10);
            const before = captureFrameSnapshot();
            state.exportDpi = val;
            if (before.exportDpi !== val) pushUndoSnapshot(before);
            syncUIWithState();
        });
    });

    // QR position
    document.querySelectorAll('[data-qr-position]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.dataset.qrPosition;
            mutateFrameWithHistory(() => { state.qrPosition = val; });
        });
    });

    // QR size
    document.querySelectorAll('[data-qr-size]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.dataset.qrSize;
            mutateFrameWithHistory(() => { state.qrSize = val; });
        });
    });

    // QR border color & custom picker
    document.querySelectorAll('[data-qr-border-color]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.dataset.qrBorderColor;
            mutateFrameWithHistory(() => { state.qrBorderColor = val; });
        });
    });
    document.getElementById('customQrBorderColorPicker')?.addEventListener('change', (e) => {
        const val = e.target.value.toLowerCase();
        mutateFrameWithHistory(() => { state.qrBorderColor = val; });
    });

    // QR border width
    document.querySelectorAll('[data-qr-border-width]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = parseFloat(e.currentTarget.dataset.qrBorderWidth);
            mutateFrameWithHistory(() => { state.qrBorderWidth = val; });
        });
    });

    // Mat board color & custom picker
    document.querySelectorAll('[data-mat-color]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const val = e.currentTarget.dataset.matColor;
            mutateFrameWithHistory(() => { state.matColor = val; });
        });
    });
    document.getElementById('customMatColorPicker')?.addEventListener('change', (e) => {
        const val = e.target.value.toLowerCase();
        mutateFrameWithHistory(() => { state.matColor = val; });
    });

    // Preview, Download, IPFS
    document.getElementById('generateBtn')?.addEventListener('click', generatePreview);
    document.getElementById('downloadBtn')?.addEventListener('click', downloadFrame);
    document.getElementById('uploadIpfsBtn')?.addEventListener('click', handleIpfsUploadClick);
    document.getElementById('confirmIpfsUploadBtn')?.addEventListener('click', savePinataAndUpload);
    document.getElementById('copyIpfsBtn')?.addEventListener('click', copyIPFSLink);

    // Multi-Wallet Header, Browse, Ownership Proof & Modals
    initWalletDiscovery();
    document.getElementById('headerConnectWalletBtn')?.addEventListener('click', () => openWalletPicker('connect'));
    document.getElementById('headerBrowseWalletBtn')?.addEventListener('click', browseConnectedWalletNFTs);
    document.getElementById('headerDisconnectWalletBtn')?.addEventListener('click', disconnectWalletSession);
    document.getElementById('walletTabConnectBtn')?.addEventListener('click', () => {
        if (connectedWallet?.address) {
            browseConnectedWalletNFTs();
        } else {
            openWalletPicker('browse');
        }
    });
    document.getElementById('connectWalletBtn')?.addEventListener('click', connectWalletAndSign);
    document.getElementById('switchWalletProofBtn')?.addEventListener('click', () => openWalletPicker('sign'));
    document.getElementById('closeWalletModalBtn')?.addEventListener('click', closeWalletModal);
    document.getElementById('closeWcQrModalBtn')?.addEventListener('click', closeWcQrModal);
    document.getElementById('copyWcUriBtn')?.addEventListener('click', copyWcPairingUri);
    document.querySelectorAll('[data-wallet-option]').forEach(btn => {
        btn.addEventListener('click', (e) => walletPickerSelect(e.currentTarget.dataset.walletOption));
    });
    document.getElementById('walletPickerModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeWalletModal();
    });
    document.getElementById('wcQrModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeWcQrModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWalletModal();
            closeWcQrModal();
        }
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
        btn.classList.toggle('active', btn.dataset.qrBorderColor.toLowerCase() === state.qrBorderColor.toLowerCase());
    });

    document.querySelectorAll('[data-qr-border-width]').forEach(btn => {
        btn.classList.toggle('active', parseFloat(btn.dataset.qrBorderWidth) === state.qrBorderWidth);
    });

    document.querySelectorAll('[data-mat-color]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.matColor.toLowerCase() === state.matColor.toLowerCase());
    });

    const matPicker = document.getElementById('customMatColorPicker');
    if (matPicker && HEX_COLOR_RE.test(state.matColor)) matPicker.value = state.matColor;

    const qrPicker = document.getElementById('customQrBorderColorPicker');
    if (qrPicker && HEX_COLOR_RE.test(state.qrBorderColor)) qrPicker.value = state.qrBorderColor;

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
    el.textContent = `${wPx.toLocaleString()} × ${hPx.toLocaleString()} px • ${state.selectedSize.width}" × ${state.selectedSize.height}" @ ${state.exportDpi} DPI • ${MATERIAL_LABELS[state.frameMaterial] || state.frameMaterial}`;
}

function resetOwnershipProof() {
    state.ownershipProof = null;
    const statusDiv = document.getElementById('ownershipProofStatus');
    const detailsSpan = document.getElementById('proofDetails');
    const btn = document.getElementById('connectWalletBtn');
    const switchBtn = document.getElementById('switchWalletProofBtn');
    if (statusDiv) statusDiv.classList.add('hidden');
    if (detailsSpan) detailsSpan.textContent = '';
    if (btn) {
        if (connectedWallet?.address) {
            btn.textContent = `✍️ Sign Proof with ${shortenAddress(connectedWallet.address)}`;
        } else {
            btn.textContent = '🔗 Connect Wallet & Sign Proof';
        }
        btn.disabled = false;
    }
    if (switchBtn) {
        switchBtn.classList.toggle('hidden', !connectedWallet?.address);
    }
}

function showStudioWorkspace(isCustomImage = false) {
    document.getElementById('studio-workspace')?.classList.remove('hidden');
    document.getElementById('ownershipProofBlock')?.classList.toggle('hidden', isCustomImage);
    document.getElementById('studio-workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ==================== ARTWORK COLOR EXTRACTION & AUTO-MATCH ====================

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

function relativeLuminance(r, g, b) {
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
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

function extractArtworkAnalysis(img) {
    try {
        // 1. Sample 64x64 grid for palette quantization
        const sampleCanvas = document.createElement('canvas');
        sampleCanvas.width = 64;
        sampleCanvas.height = 64;
        const sctx = sampleCanvas.getContext('2d', { willReadFrequently: true });
        sctx.drawImage(img, 0, 0, 64, 64);
        const { data } = sctx.getImageData(0, 0, 64, 64);

        const buckets = new Map();
        let lumSum = 0;
        let warmSum = 0;
        let pixelCount = 0;

        for (let i = 0; i < data.length; i += 4) {
            const a = data[i + 3];
            if (a < 128) continue;
            const r = data[i], g = data[i + 1], b = data[i + 2];
            lumSum += relativeLuminance(r, g, b);
            warmSum += (r - b) / 255;
            pixelCount++;

            // Quantize to 24-level steps per channel
            const qr = Math.round(r / 24) * 24;
            const qg = Math.round(g / 24) * 24;
            const qb = Math.round(b / 24) * 24;
            const key = `${qr},${qg},${qb}`;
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
            const tooClose = distinct.some(d => Math.hypot(d.r - c.r, d.g - c.g, d.b - c.b) < 48);
            if (!tooClose) distinct.push(c);
            if (distinct.length >= 5) break;
        }

        // Pick most vivid accent from distinct colors
        const vividSorted = [...distinct].sort((a, b) => b.sat - a.sat);
        const palette = distinct.map(c => rgbToHex(c.r, c.g, c.b));
        const accentHex = vividSorted[0] ? rgbToHex(vividSorted[0].r, vividSorted[0].g, vividSorted[0].b) : '#ffd700';

        // 2. Build compact 256x256 JPEG thumbnail for optional Vision LLMs
        const thumbCanvas = document.createElement('canvas');
        thumbCanvas.width = 256;
        thumbCanvas.height = 256;
        const tctx = thumbCanvas.getContext('2d');
        tctx.fillStyle = '#ffffff';
        tctx.fillRect(0, 0, 256, 256);
        const ratio = Math.min(256 / img.width, 256 / img.height);
        const dw = img.width * ratio;
        const dh = img.height * ratio;
        tctx.drawImage(img, (256 - dw) / 2, (256 - dh) / 2, dw, dh);
        const thumbnailDataUrl = thumbCanvas.toDataURL('image/jpeg', 0.78);

        return {
            palette: palette.length ? palette : ['#2c2c2c', '#ffd700', '#ffffff'],
            dominant: palette[0] || '#2c2c2c',
            secondary: palette[1] || palette[0] || '#ffffff',
            accent: accentHex,
            isDark: pixelCount > 0 ? (lumSum / pixelCount) < 0.45 : false,
            isWarm: pixelCount > 0 ? (warmSum / pixelCount) >= 0 : true,
            thumbnailDataUrl
        };
    } catch (err) {
        console.warn('Could not extract artwork palette (likely tainted canvas):', err.message);
        return null;
    }
}

function renderArtworkPaletteBar(analysis) {
    const section = document.getElementById('artworkPaletteSection');
    const container = document.getElementById('artworkPaletteSwatches');
    if (!section || !container) return;

    if (!analysis || !analysis.palette?.length) {
        section.classList.add('hidden');
        return;
    }

    container.replaceChildren();
    analysis.palette.forEach(hex => {
        const swatch = document.createElement('button');
        swatch.className = 'palette-swatch';
        swatch.style.backgroundColor = hex;
        swatch.title = `Use ${hex} as Mat Board Color`;
        swatch.setAttribute('aria-label', `Apply ${hex} as mat color`);
        swatch.addEventListener('click', () => {
            mutateFrameWithHistory(() => { state.matColor = hex; });
            addChatMessage('assistant', `Applied artwork swatch ${hex} to the mat board.`, {
                diffChips: [`Mat: ${hex}`],
                canUndo: true
            });
        });
        container.appendChild(swatch);
    });

    section.classList.remove('hidden');
}

function generateArtworkStyleSuggestions(analysis) {
    const a = analysis || {
        dominant: '#2c2c2c',
        secondary: '#8b5cf6',
        accent: '#ffd700',
        isDark: false,
        isWarm: true
    };

    const softTintedMat = a.isDark
        ? blendHex(a.dominant, '#111827', 0.55)
        : blendHex(a.dominant, '#ffffff', 0.78);

    const complementFrame = a.isWarm
        ? (a.isDark ? 'metal-gold' : 'wood-walnut')
        : (a.isDark ? 'metal-silver' : 'metal-black');

    const complementMat = a.isWarm ? '#f5f5dc' : '#ffffff';

    return [
        {
            name: 'Gallery Harmony',
            description: `${a.isWarm ? 'Warm' : 'Cool'} gallery pairing with artwork-accent QR border`,
            changes: {
                frameMaterial: complementFrame,
                matColor: complementMat,
                qrBorderColor: a.accent,
                borderSize: 2,
                qrBorderWidth: 0.1
            }
        },
        {
            name: 'Artwork Color-Match',
            description: `Custom tinted mat (${softTintedMat}) pulled directly from your NFT`,
            changes: {
                frameMaterial: a.isDark ? 'metal-gold' : 'wood-black',
                matColor: softTintedMat,
                qrBorderColor: a.accent,
                borderSize: 2,
                qrBorderWidth: 0.15
            }
        },
        {
            name: 'High-Contrast Museum',
            description: a.isDark ? 'Crisp archival white mat makes dark art pop' : 'Deep charcoal mat creates dramatic museum contrast',
            changes: {
                frameMaterial: a.isDark ? 'metal-black' : 'metal-gold',
                matColor: a.isDark ? '#ffffff' : '#2c2c2c',
                qrBorderColor: a.isDark ? '#000000' : '#ffd700',
                borderSize: 2,
                qrBorderWidth: 0.1
            }
        }
    ];
}

function renderStyleSuggestionsTray(suggestions) {
    const tray = document.getElementById('styleSuggestionsTray');
    if (!tray) return;
    if (!Array.isArray(suggestions) || suggestions.length === 0) {
        tray.classList.add('hidden');
        return;
    }

    tray.replaceChildren();
    suggestions.slice(0, 3).forEach((s) => {
        const card = document.createElement('button');
        card.className = 'style-suggestion-card';
        card.type = 'button';

        const title = document.createElement('div');
        title.className = 'style-card-title';
        title.textContent = s.name || 'Suggested Look';

        const desc = document.createElement('div');
        desc.className = 'style-card-desc';
        desc.textContent = s.description || '';

        const swatches = document.createElement('div');
        swatches.className = 'style-card-swatches';

        const frameCol = s.changes?.frameMaterial === 'match-mat'
            ? (s.changes?.matColor || state.matColor)
            : getFrameColor(s.changes?.frameMaterial || state.frameMaterial);
        const matCol = s.changes?.matColor || state.matColor;
        const qrCol = s.changes?.qrBorderColor === 'match-mat'
            ? matCol
            : (s.changes?.qrBorderColor || state.qrBorderColor);

        [
            [frameCol, 'Frame'],
            [matCol, 'Mat'],
            [qrCol, 'QR Border']
        ].forEach(([color, label]) => {
            const dot = document.createElement('span');
            dot.className = 'style-card-dot';
            dot.style.backgroundColor = color;
            dot.title = `${label}: ${color}`;
            swatches.appendChild(dot);
        });

        const tag = document.createElement('span');
        tag.className = 'style-card-tag';
        tag.textContent = 'Apply →';
        swatches.appendChild(tag);

        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(swatches);

        card.addEventListener('click', async () => {
            tray.querySelectorAll('.style-suggestion-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            const diffChips = await applyFrameChanges(s.changes || {});
            addChatMessage('assistant', `Applied "${s.name}" look.`, {
                diffChips,
                canUndo: diffChips.length > 0
            });
        });

        tray.appendChild(card);
    });

    tray.classList.remove('hidden');
}

async function runAutoMatchArtwork(applyFirst = true) {
    if (!state.nftData) {
        showError('Load an NFT or custom image first to auto-match colors.');
        return;
    }

    switchStudioTab('ai');
    const suggestions = generateArtworkStyleSuggestions(state.artworkAnalysis);
    renderStyleSuggestionsTray(suggestions);

    if (applyFirst && suggestions[0]) {
        const diffChips = await applyFrameChanges(suggestions[0].changes);
        const tray = document.getElementById('styleSuggestionsTray');
        tray?.querySelector('.style-suggestion-card')?.classList.add('selected');
        const paletteInfo = state.artworkAnalysis?.palette?.length
            ? `Sampled ${state.artworkAnalysis.palette.slice(0, 4).join(', ')} from your artwork.`
            : 'Generated 3 balanced gallery presets.';
        addChatMessage('assistant', `✨ Auto-matched "${suggestions[0].name}"! ${paletteInfo} Click any of the 3 style cards above to A/B compare.`, {
            diffChips,
            canUndo: diffChips.length > 0
        });
    } else {
        addChatMessage('assistant', '🎨 Generated 3 tailored looks above based on your artwork palette — click any card to preview it live!');
    }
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
    // Rewrite public IPFS gateways that block cross-origin browser requests to our primary CORS-friendly gateway
    const publicIpfsMatch = trimmed.match(/^https?:\/\/(?:dweb\.link|ipfs\.io|cloudflare-ipfs\.com)\/ipfs\/(.+)$/i);
    if (publicIpfsMatch) {
        return `${IPFS_GATEWAYS[0]}${publicIpfsMatch[1]}`;
    }
    if (trimmed.startsWith('ar://')) {
        return `https://arweave.net/${trimmed.slice(5)}`;
    }
    // Encode raw SVG strings and unencoded SVG data URIs (e.g. CryptoPunksData with raw '#' hex colors)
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

async function loadNFT(prefetchedMetadata = null) {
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
        state.artworkAnalysis = null;
        aiChatHistory = [];
        resetOwnershipProof();

        showLoading(true);
        hideError();

        const validPrefetched =
            prefetchedMetadata &&
            typeof prefetchedMetadata === 'object' &&
            typeof prefetchedMetadata.image === 'string' &&
            isSafeHttpOrDataImageUrl(prefetchedMetadata.image)
                ? {
                    name: prefetchedMetadata.name || `NFT #${tokenIdInput}`,
                    description: prefetchedMetadata.description || '',
                    image: prefetchedMetadata.image,
                    contractAddress: contractInput,
                    tokenId: tokenIdInput,
                    standard: prefetchedMetadata.standard || 'ERC-721'
                }
                : null;

        let metadata;
        if (validPrefetched) {
            metadata = validPrefetched;
        } else {
            metadata = await fetchNFTMetadata(contractInput, tokenIdInput, network);
        }

        if (!metadata.image) {
            throw new Error('No image found in NFT metadata.');
        }

        state.nftData = metadata;
        displayNFT(metadata);
        showStudioWorkspace(false);
        await generatePreview({ analyzeArtwork: true });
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
    state.artworkAnalysis = null;
    aiChatHistory = [];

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
    showStudioWorkspace(true);
    await generatePreview({ analyzeArtwork: true });
}

async function fetchJsonWithIpfsFallback(uri) {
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
    const normalizedUrl = normalizeMediaUrl(uri);
    const urlsToTry = ipfsPath
        ? IPFS_GATEWAYS.map(gw => `${gw}${ipfsPath}`)
        : [normalizedUrl];

    // Add CORS-safe JSON proxy fallbacks for HTTPS metadata servers without Access-Control-Allow-Origin (e.g., Azuki Elementals)
    const proxySourceUrl = urlsToTry[0];
    if (proxySourceUrl && (proxySourceUrl.startsWith('https://') || proxySourceUrl.startsWith('http://'))) {
        urlsToTry.push(
            `https://api.allorigins.win/raw?url=${encodeURIComponent(proxySourceUrl)}`,
            `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(proxySourceUrl)}`
        );
    }

    let lastError;
    for (const url of urlsToTry) {
        try {
            const resp = await fetch(url, { headers: { Accept: 'application/json, text/plain, */*' } });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const text = await resp.text();
            const parsed = JSON.parse(text);
            if (parsed && typeof parsed === 'object') {
                return parsed;
            }
        } catch (err) {
            lastError = err;
        }
    }
    throw new Error(`Failed to fetch NFT metadata JSON: ${lastError?.message || 'Unknown error'}`);
}

async function fetchNFTMetadataFromBlockscout(contractAddress, tokenId, network) {
    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig?.blockscoutApi) return null;

    try {
        const url = `${netConfig.blockscoutApi}/tokens/${encodeURIComponent(contractAddress)}/instances/${encodeURIComponent(tokenId)}`;
        const resp = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!resp.ok) return null;

        const raw = await resp.json();
        const meta = raw.metadata || {};
        const rawImage = raw.image_url || meta.image || meta.image_url || meta.image_data || '';
        const imageUrl = normalizeMediaUrl(rawImage);
        if (!imageUrl) return null;

        return {
            name: meta.name || `${raw.token?.name || 'NFT'} #${tokenId}`,
            description: meta.description || '',
            image: imageUrl,
            contractAddress,
            tokenId,
            standard: raw.token?.type || 'ERC-721'
        };
    } catch (_) {
        return null;
    }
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
    if (!netConfig) throw new Error(`Unsupported network: ${network}`);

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

            try {
                const contract721 = new ethers.Contract(contractAddress, erc721Abi, provider);
                tokenURI = await contract721.tokenURI(tokenId);
                if (tokenURI) break;
            } catch (err721) {
                lastRpcError = err721;
            }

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

    let metadataError;
    if (tokenURI) {
        try {
            const metadata = await fetchJsonWithIpfsFallback(tokenURI);
            const rawImage = metadata.image || metadata.image_url || metadata.image_data || '';
            const imageUrl = normalizeMediaUrl(rawImage);

            if (imageUrl) {
                return {
                    name: metadata.name || `NFT #${tokenId}`,
                    description: metadata.description || '',
                    image: imageUrl,
                    contractAddress,
                    tokenId,
                    standard: isErc1155 ? 'ERC-1155' : 'ERC-721'
                };
            }
            metadataError = new Error('No image found in NFT metadata.');
        } catch (err) {
            metadataError = err;
            console.warn('Direct/proxy tokenURI fetch failed, trying Blockscout fallback:', err);
        }
    } else {
        console.warn('All RPC endpoints failed for tokenURI, trying Blockscout fallback:', lastRpcError);
    }

    // Fallback: Blockscout v2 single-instance API (CORS-friendly & indexes off-chain metadata)
    const blockscoutMeta = await fetchNFTMetadataFromBlockscout(contractAddress, tokenId, network);
    if (blockscoutMeta) {
        return blockscoutMeta;
    }

    if (metadataError) {
        throw metadataError;
    }
    throw new Error(
        `Unable to fetch NFT metadata on ${netConfig.name}. Verify the network, contract address (ERC-721 or ERC-1155), and token ID.`
    );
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

async function resolveEnsAddress(ensName) {
    if (typeof ethers === 'undefined') return null;
    for (const rpcUrl of METADATA_STANDARDS.ethereum.rpcUrls) {
        try {
            const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
            const resolved = await provider.resolveName(ensName);
            if (resolved && /^0x[a-fA-F0-9]{40}$/.test(resolved)) {
                return resolved;
            }
        } catch (_) {
            // Try next Ethereum RPC
        }
    }
    return null;
}

async function loadWalletNFTs() {
    const rawInput = document.getElementById('walletAddress').value.trim();
    const network = document.getElementById('walletNetwork')?.value || 'ethereum';

    if (!rawInput) {
        showError('Please connect a wallet or enter a wallet address / ENS name.');
        return;
    }

    const netConfig = METADATA_STANDARDS[network];
    if (!netConfig) {
        showError('Unsupported network selected.');
        return;
    }

    const isHexAddress = /^0x[a-fA-F0-9]{40}$/.test(rawInput);
    const isEnsName = /^[a-z0-9-]+(\.[a-z0-9-]+)*\.eth$/i.test(rawInput);
    if (!isHexAddress && !isEnsName) {
        showError('Enter a valid 0x wallet address or .eth ENS name (e.g., vitalik.eth).');
        return;
    }

    showLoading(true);
    hideError();

    try {
        let walletAddress = rawInput;
        if (isEnsName) {
            const resolved = await resolveEnsAddress(rawInput);
            if (!resolved) {
                throw new Error(`Could not resolve ENS name "${rawInput}".`);
            }
            walletAddress = resolved;
        }

        const apiUrl = `${netConfig.blockscoutApi}/addresses/${encodeURIComponent(walletAddress)}/nft?type=ERC-721,ERC-1155`;
        const response = await fetch(apiUrl, { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error(`Explorer API returned HTTP ${response.status}`);

        const data = await response.json();
        const items = Array.isArray(data.items) ? data.items : [];
        if (items.length === 0) {
            showError(`No NFTs found in ${isEnsName ? rawInput : shortenAddress(walletAddress)} on ${netConfig.name}.`);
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

    nfts.slice(0, 50).forEach(nft => {
        const metadata = nft.metadata || {};
        const contractAddr = nft.token?.address_hash || nft.token?.address || '';
        const tokenId = parseTokenIdToDecimal(nft.id);
        const nftName = metadata.name || nft.token?.name || 'Unnamed NFT';
        const normalizedImage = normalizeMediaUrl(nft.image_url || metadata.image || '');

        if (!/^0x[a-fA-F0-9]{40}$/.test(contractAddr) || !tokenId) return;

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
            loadNFT(normalizedImage ? {
                name: nftName,
                description: metadata.description || '',
                image: normalizedImage,
                standard: nft.token?.type || 'ERC-721'
            } : null);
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

// ==================== POPULAR COLLECTIONS & TOP NFT BROWSER ====================

const collectionNftCache = new Map(); // key: `${network}:${contract.toLowerCase()}` -> { items, nextPageParams, cryptoPunkCursor }
let selectedCollection = null;
let activeCollectionLoadId = 0;

const NFT_THUMB_PLACEHOLDER =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='150'%3E%3Crect fill='%23e5e7eb' width='150' height='150'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236b7280' font-family='sans-serif' font-size='13'%3ENo Preview%3C/text%3E%3C/svg%3E";

function attachFallbackImageSrc(imgEl, rawUrl) {
    const normalized = normalizeMediaUrl(rawUrl || '');
    if (!isSafeHttpOrDataImageUrl(normalized)) {
        imgEl.src = NFT_THUMB_PLACEHOLDER;
        return;
    }

    const candidates = [normalized];
    const ipfsPath = extractIpfsPath(normalized);
    if (ipfsPath) {
        for (const gw of IPFS_GATEWAYS) {
            const c = `${gw}${ipfsPath}`;
            if (!candidates.includes(c)) candidates.push(c);
        }
    }
    if (normalized.startsWith('http://') || normalized.startsWith('https://')) {
        candidates.push(`https://wsrv.nl/?url=${encodeURIComponent(normalized)}&output=png`);
    }
    candidates.push(NFT_THUMB_PLACEHOLDER);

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

function selectAndLoadNFT(contract, tokenId, network = 'ethereum', prefetchedMetadata = null) {
    const netEl = document.getElementById('network');
    const contractEl = document.getElementById('contract');
    const tokenEl = document.getElementById('tokenId');
    if (netEl) netEl.value = network;
    if (contractEl) contractEl.value = contract;
    if (tokenEl) tokenEl.value = String(tokenId);
    loadNFT(prefetchedMetadata);
}

function renderIconicTopNFTs() {
    const strip = document.getElementById('iconicNftsStrip');
    if (!strip) return;
    strip.replaceChildren();

    ICONIC_TOP_NFTS.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'iconic-nft-pill';

        const labelSpan = document.createElement('span');
        labelSpan.textContent = item.label;
        btn.appendChild(labelSpan);

        if (item.network && item.network !== 'ethereum') {
            const chainTag = document.createElement('span');
            chainTag.className = `chain-tag chain-tag-${item.network}`;
            chainTag.textContent = METADATA_STANDARDS[item.network]?.name || item.network;
            btn.appendChild(chainTag);
        }

        btn.addEventListener('click', () => {
            selectAndLoadNFT(item.contract, item.tokenId, item.network);
        });
        strip.appendChild(btn);
    });
}

function applyCollectionFilters() {
    const query = (document.getElementById('collectionSearch')?.value || '').trim().toLowerCase();
    const filtered = POPULAR_COLLECTIONS.filter(collection => {
        const network = collection.network || 'ethereum';
        const matchesChain = activeCollectionChain === 'all' || network === activeCollectionChain;
        if (!matchesChain) return false;
        if (!query) return true;
        const netName = (METADATA_STANDARDS[network]?.name || network).toLowerCase();
        return (
            collection.name.toLowerCase().includes(query) ||
            collection.description.toLowerCase().includes(query) ||
            netName.includes(query)
        );
    });
    displayCollections(filtered);
}

function initializeCollections() {
    if (collectionsInitialized) return;
    collectionsInitialized = true;

    renderIconicTopNFTs();
    applyCollectionFilters();

    document.getElementById('collectionSearch')?.addEventListener('input', applyCollectionFilters);

    document.querySelectorAll('#chainFilterBar .chain-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            activeCollectionChain = btn.dataset.chain || 'all';
            document.querySelectorAll('#chainFilterBar .chain-filter-btn').forEach(b => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-pressed', String(isActive));
            });
            applyCollectionFilters();
        });
    });

    document.getElementById('loadCollectionNftBtn')?.addEventListener('click', loadCollectionNFT);
    document.getElementById('tokenIdSearch')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            loadCollectionNFT();
        }
    });
    document.getElementById('randomCollectionNftBtn')?.addEventListener('click', loadRandomCollectionNFT);
    document.getElementById('loadMoreCollectionNftsBtn')?.addEventListener('click', () => {
        if (selectedCollection) {
            loadCollectionTopNFTs(selectedCollection, { append: true });
        }
    });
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
        p.textContent = 'No collections found matching your search or chain filter.';
        grid.appendChild(p);
        return;
    }

    collections.forEach(collection => {
        const network = collection.network || 'ethereum';
        const networkLabel = METADATA_STANDARDS[network]?.name || network;

        const card = document.createElement('div');
        card.className = 'collection-card';
        if (selectedCollection && selectedCollection.contract.toLowerCase() === collection.contract.toLowerCase()) {
            card.classList.add('selected');
        }

        const chainBadge = document.createElement('span');
        chainBadge.className = `collection-chain-badge chain-tag-${network}`;
        chainBadge.textContent = networkLabel;

        const iconDiv = document.createElement('div');
        iconDiv.className = 'collection-icon';
        iconDiv.textContent = collection.icon;

        const nameDiv = document.createElement('div');
        nameDiv.className = 'collection-name';
        nameDiv.textContent = collection.name;

        const descDiv = document.createElement('div');
        descDiv.className = 'collection-description';
        descDiv.textContent = collection.description;

        card.appendChild(chainBadge);
        card.appendChild(iconDiv);
        card.appendChild(nameDiv);
        card.appendChild(descDiv);

        card.addEventListener('click', () => {
            document.querySelectorAll('.collection-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedCollection = collection;

            const section = document.getElementById('collectionNftsSection');
            section.classList.remove('hidden');
            document.getElementById('collectionNftsTitle').textContent = `${collection.icon} ${collection.name} (${networkLabel}) — Click any NFT to Frame`;
            section.dataset.contract = collection.contract;
            section.dataset.network = network;
            const tokenInput = document.getElementById('tokenIdSearch');
            if (tokenInput) tokenInput.value = '';

            loadCollectionTopNFTs(collection, { append: false });
            section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        grid.appendChild(card);
    });
}

async function fetchBlockscoutCollectionPage(collection, nextPageParams = null) {
    const netConfig = METADATA_STANDARDS[collection.network || 'ethereum'];
    if (!netConfig?.blockscoutApi) return { items: [], nextPageParams: null };

    const url = new URL(`${netConfig.blockscoutApi}/tokens/${encodeURIComponent(collection.contract)}/instances`);
    if (nextPageParams && typeof nextPageParams === 'object') {
        Object.entries(nextPageParams).forEach(([k, v]) => {
            if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
        });
    }

    const resp = await fetch(url.toString(), { headers: { Accept: 'application/json' } });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    const items = (Array.isArray(data.items) ? data.items : [])
        .map(raw => {
            const id = parseTokenIdToDecimal(raw.id);
            const image = raw.image_url || raw.metadata?.image || raw.metadata?.image_url || '';
            const name = raw.metadata?.name || `${collection.name} #${id}`;
            return { id, name, image, badge: '' };
        })
        .filter(item => item.id && item.image);

    return {
        items,
        nextPageParams: data.next_page_params || null
    };
}

async function fetchFeaturedCollectionTokens(collection) {
    const featured = Array.isArray(collection.featuredTokens) ? collection.featuredTokens : [];
    if (featured.length === 0) return [];

    const network = collection.network || 'ethereum';
    const netConfig = METADATA_STANDARDS[network];

    // Special fast on-chain SVG path for CryptoPunks
    if (network === 'ethereum' && collection.contract.toLowerCase() === CRYPTOPUNKS_CONTRACT) {
        const results = await Promise.allSettled(
            featured.map(async (entry) => {
                const meta = await fetchCryptoPunkMetadata(entry.id, netConfig.rpcUrls);
                return { id: entry.id, name: meta.name, image: meta.image, badge: entry.badge || '⭐ Iconic' };
            })
        );
        return results.filter(r => r.status === 'fulfilled' && r.value.image).map(r => r.value);
    }

    // Try Blockscout single-instance endpoint first (fast JSON, avoids rate-limiting RPCs), fall back to fetchNFTMetadata
    const results = await Promise.allSettled(
        featured.slice(0, 6).map(async (entry) => {
            if (netConfig?.blockscoutApi) {
                try {
                    const resp = await fetch(
                        `${netConfig.blockscoutApi}/tokens/${encodeURIComponent(collection.contract)}/instances/${encodeURIComponent(entry.id)}`,
                        { headers: { Accept: 'application/json' } }
                    );
                    if (resp.ok) {
                        const raw = await resp.json();
                        const image = raw.image_url || raw.metadata?.image || raw.metadata?.image_url || '';
                        if (image) {
                            return {
                                id: entry.id,
                                name: raw.metadata?.name || `${collection.name} #${entry.id}`,
                                image,
                                badge: entry.badge || '⭐ Iconic'
                            };
                        }
                    }
                } catch (_) {
                    // Fall through to direct RPC metadata fetch
                }
            }

            const meta = await fetchNFTMetadata(collection.contract, entry.id, network);
            return { id: entry.id, name: meta.name, image: meta.image, badge: entry.badge || '⭐ Iconic' };
        })
    );

    return results.filter(r => r.status === 'fulfilled' && r.value.image).map(r => r.value);
}

function renderCollectionNFTCards(collection, items, { append = false } = {}) {
    const grid = document.getElementById('collectionNftsGrid');
    if (!grid) return;
    if (!append) grid.replaceChildren();

    if (!append && items.length === 0) {
        const p = document.createElement('p');
        p.style.gridColumn = '1 / -1';
        p.style.textAlign = 'center';
        p.style.color = '#666';
        p.textContent = 'Could not load thumbnails automatically — enter a Token ID below or click Surprise Me.';
        grid.appendChild(p);
        return;
    }

    const network = collection.network || 'ethereum';

    items.forEach(nft => {
        const card = document.createElement('div');
        card.className = 'nft-grid-item';
        card.setAttribute('role', 'button');
        card.tabIndex = 0;

        if (nft.badge) {
            const badge = document.createElement('span');
            badge.className = 'nft-badge-tag';
            badge.textContent = nft.badge;
            card.appendChild(badge);
        }

        const img = document.createElement('img');
        img.alt = nft.name || `#${nft.id}`;
        img.loading = 'lazy';
        attachFallbackImageSrc(img, nft.image);

        const info = document.createElement('div');
        info.className = 'nft-grid-item-info';

        const nameEl = document.createElement('div');
        nameEl.className = 'nft-grid-item-name';
        nameEl.textContent = nft.name || `${collection.name} #${nft.id}`;

        const idStr = String(nft.id);
        const idEl = document.createElement('div');
        idEl.className = 'nft-grid-item-id';
        idEl.textContent = idStr.length > 12 ? `#${idStr.slice(0, 6)}…${idStr.slice(-4)}` : `#${idStr}`;
        idEl.title = `#${idStr}`;

        info.appendChild(nameEl);
        info.appendChild(idEl);
        card.appendChild(img);
        card.appendChild(info);

        const handleSelect = () => {
            grid.querySelectorAll('.nft-grid-item').forEach(i => i.classList.remove('selected'));
            card.classList.add('selected');
            const normalizedImg = normalizeMediaUrl(nft.image || '');
            selectAndLoadNFT(collection.contract, nft.id, network, normalizedImg ? {
                name: nft.name || `${collection.name} #${nft.id}`,
                description: collection.description || '',
                image: normalizedImg
            } : null);
        };

        card.addEventListener('click', handleSelect);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelect();
            }
        });

        grid.appendChild(card);
    });
}

async function loadCollectionTopNFTs(collection, { append = false } = {}) {
    const loadId = ++activeCollectionLoadId;
    const cacheKey = `${collection.network || 'ethereum'}:${collection.contract.toLowerCase()}`;
    const loadingEl = document.getElementById('collectionNftsLoading');
    const loadMoreBtn = document.getElementById('loadMoreCollectionNftsBtn');
    const grid = document.getElementById('collectionNftsGrid');

    // Return cached items immediately on non-append re-selection
    if (!append && collectionNftCache.has(cacheKey)) {
        const cached = collectionNftCache.get(cacheKey);
        loadingEl?.classList.add('hidden');
        renderCollectionNFTCards(collection, cached.items, { append: false });
        loadMoreBtn?.classList.toggle('hidden', !cached.hasMore);
        return;
    }

    if (!append && grid) grid.replaceChildren();
    if (loadingEl) {
        loadingEl.textContent = append
            ? `Loading more ${collection.name} NFTs…`
            : `Loading top ${collection.name} NFTs…`;
        loadingEl.classList.remove('hidden');
    }
    if (loadMoreBtn) {
        loadMoreBtn.disabled = true;
        if (!append) loadMoreBtn.classList.add('hidden');
    }

    try {
        const network = collection.network || 'ethereum';
        const isCryptoPunks = network === 'ethereum' && collection.contract.toLowerCase() === CRYPTOPUNKS_CONTRACT;
        const existing = collectionNftCache.get(cacheKey) || { items: [], nextPageParams: null, cryptoPunkCursor: 1, hasMore: false };

        let newItems = [];
        let nextPageParams = existing.nextPageParams;
        let cryptoPunkCursor = existing.cryptoPunkCursor;
        let hasMore = false;

        if (isCryptoPunks) {
            if (!append) {
                newItems = await fetchFeaturedCollectionTokens(collection);
                cryptoPunkCursor = 1;
            } else {
                const netConfig = METADATA_STANDARDS.ethereum;
                const batchIds = [];
                while (batchIds.length < 8 && cryptoPunkCursor < 9999) {
                    const idStr = String(cryptoPunkCursor++);
                    if (!existing.items.some(it => it.id === idStr)) batchIds.push(idStr);
                }
                const results = await Promise.allSettled(
                    batchIds.map(async (id) => {
                        const meta = await fetchCryptoPunkMetadata(id, netConfig.rpcUrls);
                        return { id, name: meta.name, image: meta.image, badge: '' };
                    })
                );
                newItems = results.filter(r => r.status === 'fulfilled' && r.value.image).map(r => r.value);
            }
            hasMore = cryptoPunkCursor < 9999;
        } else if (!append) {
            // Fetch curated iconic tokens + live Blockscout collection page in parallel
            const [featuredResult, liveResult] = await Promise.allSettled([
                fetchFeaturedCollectionTokens(collection),
                fetchBlockscoutCollectionPage(collection, null)
            ]);

            const featuredItems = featuredResult.status === 'fulfilled' ? featuredResult.value : [];
            const liveItems = liveResult.status === 'fulfilled' ? liveResult.value.items : [];
            nextPageParams = liveResult.status === 'fulfilled' ? liveResult.value.nextPageParams : null;

            const seen = new Set();
            const merged = [];
            for (const item of [...featuredItems, ...liveItems]) {
                if (!seen.has(item.id)) {
                    seen.add(item.id);
                    merged.push(item);
                }
            }
            newItems = merged.slice(0, 24);
            hasMore = Boolean(nextPageParams);
        } else if (existing.nextPageParams) {
            const page = await fetchBlockscoutCollectionPage(collection, existing.nextPageParams);
            const seen = new Set(existing.items.map(it => it.id));
            newItems = page.items.filter(it => !seen.has(it.id)).slice(0, 18);
            nextPageParams = page.nextPageParams;
            hasMore = Boolean(nextPageParams);
        }

        if (loadId !== activeCollectionLoadId) return; // User switched collections while loading

        const combinedItems = append ? [...existing.items, ...newItems] : newItems;
        collectionNftCache.set(cacheKey, { items: combinedItems, nextPageParams, cryptoPunkCursor, hasMore });

        renderCollectionNFTCards(collection, newItems, { append });
        loadMoreBtn?.classList.toggle('hidden', !hasMore);
    } catch (err) {
        if (loadId !== activeCollectionLoadId) return;
        console.warn('Collection top NFTs load error:', err);
        if (!append) renderCollectionNFTCards(collection, [], { append: false });
    } finally {
        if (loadId === activeCollectionLoadId) {
            loadingEl?.classList.add('hidden');
            if (loadMoreBtn) loadMoreBtn.disabled = false;
        }
    }
}

function loadRandomCollectionNFT() {
    if (!selectedCollection) {
        showError('Please select a collection first.');
        return;
    }
    const network = selectedCollection.network || 'ethereum';
    // For sparse / non-sequential collections (e.g. Art Blocks, Courtyard.io), pick from cached or featured tokens
    const cacheKey = `${network}:${selectedCollection.contract.toLowerCase()}`;
    const cached = collectionNftCache.get(cacheKey);
    const isSparse = Boolean(selectedCollection.sparseIds);

    let tokenId;
    if (isSparse && cached?.items?.length) {
        tokenId = cached.items[Math.floor(Math.random() * cached.items.length)].id;
    } else if (isSparse && selectedCollection.featuredTokens?.length) {
        tokenId = selectedCollection.featuredTokens[Math.floor(Math.random() * selectedCollection.featuredTokens.length)].id;
    } else {
        const max = selectedCollection.maxTokenId || 9999;
        tokenId = String(Math.floor(Math.random() * max) + 1);
    }

    selectAndLoadNFT(selectedCollection.contract, tokenId, network);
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

    selectAndLoadNFT(contract, tokenId, network);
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

    if (!textured || material === 'match-mat') return;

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

    const requestedBorderPx = state.borderSize * dpi;
    const borderPixels = Math.min(requestedBorderPx, minDim * 0.22);

    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    const textured = state.exportStyle === 'textured';

    drawFrameBackground(ctx, canvasWidth, canvasHeight, borderPixels, state.frameMaterial, textured);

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
    drawQRCodeOnCanvas(ctx, canvasWidth, canvasHeight, borderPixels, qrReservedHeight, minDim, qrUrl);

    if (textured) {
        const depthGrad = ctx.createLinearGradient(0, 0, matteOffset * 2, matteOffset * 2);
        depthGrad.addColorStop(0, 'rgba(0, 0, 0, 0.3)');
        depthGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = depthGrad;
        ctx.fillRect(0, 0, matteOffset * 2, canvasHeight);
        ctx.fillRect(0, 0, canvasWidth, matteOffset * 2);
    }
}

async function generatePreview(options = {}) {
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
        if (options.analyzeArtwork || !state.artworkAnalysis) {
            const analysis = extractArtworkAnalysis(loaded.img);
            if (analysis) {
                state.artworkAnalysis = analysis;
                renderArtworkPaletteBar(analysis);
                renderStyleSuggestionsTray(generateArtworkStyleSuggestions(analysis));
            }
        }
        await renderFrameToCanvas(canvas, loaded.img, 72);
    } finally {
        loaded.revoke();
    }

    document.getElementById('downloadBtn')?.classList.remove('hidden');
    document.getElementById('uploadIpfsBtn')?.classList.remove('hidden');

    updateExportDimensionsInfo();
    updatePricingEstimates();
}

async function downloadFrame() {
    if (!state.nftData) return;

    const btn = document.getElementById('downloadBtn');
    const originalText = btn ? btn.textContent : '⬇️ Download High-Res PNG';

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
        return await loadImageElement(normalizeMediaUrl(src), false);
    }
}

// ==================== PRICING (SAFE DOM) ====================

function updatePricingEstimates() {
    const size = `${state.selectedSize.width}" × ${state.selectedSize.height}"`;
    const priceSizeEl = document.getElementById('priceSize');
    if (priceSizeEl) priceSizeEl.textContent = size;

    const squareInches = state.selectedSize.width * state.selectedSize.height;
    const frameBaseCost = 30 + squareInches * 0.15;

    const priceData = [
        { site: 'Printful', print: 15 + squareInches * 0.08, framed: 15 + squareInches * 0.08 + frameBaseCost },
        { site: 'Mpix', print: 20 + squareInches * 0.10, framed: 20 + squareInches * 0.10 + frameBaseCost + 10 },
        { site: 'Nations Photo', print: 12 + squareInches * 0.06, framed: 12 + squareInches * 0.06 + frameBaseCost - 10 },
        { site: 'Canvaspop', print: 25 + squareInches * 0.12, framed: 25 + squareInches * 0.12 + frameBaseCost },
        { site: 'Shutterfly', print: 10 + squareInches * 0.05, framed: 10 + squareInches * 0.05 + frameBaseCost - 5 }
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

// ==================== AI STYLIST (OFFLINE NL + VISION + TOOL CALLING) ====================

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
    maxCalls: 12,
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
    model: localStorage.getItem('ai_model') || '',
    enableVision: localStorage.getItem('ai_enable_vision') !== 'false'
};

function updateAiModeBadge() {
    const badge = document.getElementById('aiModeBadge');
    if (!badge) return;
    const hasCloudKey = aiConfig.provider !== 'local' && Boolean(aiConfig.apiKey);
    const supportsVision = (aiConfig.provider === 'openai' || aiConfig.provider === 'anthropic') && aiConfig.enableVision && hasCloudKey;

    if (supportsVision) {
        badge.textContent = `👁️ ${aiConfig.provider.toUpperCase()} Vision + Local Mode`;
    } else if (hasCloudKey) {
        badge.textContent = `🤖 ${aiConfig.provider.toUpperCase()} + Local Mode`;
    } else if (aiConfig.provider === 'local') {
        badge.textContent = '🖥️ Ollama + Local Mode';
    } else {
        badge.textContent = '⚡ Instant Local Mode + Color AI';
    }
}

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

    document.getElementById('chatInput')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendChatMessage();
        }
    });
}

function toggleApiConfig() {
    const panel = document.getElementById('apiConfigPanel');
    if (!panel) return;
    panel.classList.toggle('hidden');

    const providerEl = document.getElementById('apiProvider');
    const keyEl = document.getElementById('apiKey');
    const urlEl = document.getElementById('localUrl');
    const modelEl = document.getElementById('apiModel');
    const visionEl = document.getElementById('enableVisionCheckbox');

    if (providerEl) providerEl.value = aiConfig.provider;
    if (keyEl) keyEl.value = aiConfig.apiKey;
    if (urlEl) urlEl.value = aiConfig.localUrl;
    if (modelEl) modelEl.value = aiConfig.model;
    if (visionEl) visionEl.checked = aiConfig.enableVision;

    updateApiConfigVisibility();
}

function saveApiConfig() {
    aiConfig.provider = document.getElementById('apiProvider')?.value || 'huggingface';
    aiConfig.apiKey = (document.getElementById('apiKey')?.value || '').trim();
    aiConfig.localUrl = (document.getElementById('localUrl')?.value || 'http://localhost:11434').trim().replace(/\/+$/, '');
    aiConfig.model = (document.getElementById('apiModel')?.value || '').trim();
    aiConfig.enableVision = Boolean(document.getElementById('enableVisionCheckbox')?.checked);

    localStorage.setItem('ai_provider', aiConfig.provider);
    localStorage.setItem('ai_api_key_enc', encodeKey(aiConfig.apiKey));
    localStorage.setItem('ai_local_url', aiConfig.localUrl);
    localStorage.setItem('ai_model', aiConfig.model);
    localStorage.setItem('ai_enable_vision', String(aiConfig.enableVision));
    localStorage.removeItem('ai_api_key');

    updateAiModeBadge();
    addChatMessage('assistant', `Saved AI configuration (${aiConfig.provider}${aiConfig.enableVision && (aiConfig.provider === 'openai' || aiConfig.provider === 'anthropic') ? ' with Vision 👁️' : ''}).`);
    document.getElementById('apiConfigPanel')?.classList.add('hidden');
}

function updateApiConfigVisibility() {
    const provider = document.getElementById('apiProvider')?.value || 'huggingface';
    const apiKeyGroup = document.getElementById('apiKeyGroup');
    const localUrlGroup = document.getElementById('localUrlGroup');
    const visionGroup = document.getElementById('visionToggleGroup');
    const apiKeyInput = document.getElementById('apiKey');
    const apiKeyHelp = document.getElementById('apiKeyHelp');
    const apiModel = document.getElementById('apiModel');

    if (apiModel) apiModel.placeholder = `Default: ${DEFAULT_MODELS[provider] || ''}`;
    if (visionGroup) visionGroup.classList.toggle('hidden', !(provider === 'openai' || provider === 'anthropic'));

    if (provider === 'local') {
        apiKeyGroup?.classList.add('hidden');
        localUrlGroup?.classList.remove('hidden');
    } else {
        apiKeyGroup?.classList.remove('hidden');
        localUrlGroup?.classList.add('hidden');
        if (apiKeyInput) apiKeyInput.placeholder = provider === 'huggingface' ? 'hf_...' : 'sk-...';
        if (apiKeyHelp) {
            apiKeyHelp.textContent = provider === 'huggingface'
                ? 'Requires your own free Hugging Face token (huggingface.co/settings/tokens). Stored locally.'
                : 'Stored locally in your browser and sent directly to the provider. Direct commands & Auto-Match also work offline.';
        }
    }
}

// Instant offline natural-language command parser (works with zero API key!)
function parseLocalCommand(message) {
    const text = message.trim().toLowerCase();

    if (/^(undo|go back|revert|previous)(\s+that)?[!.]?$/.test(text)) {
        return { action: 'undo' };
    }
    if (/^redo(\s+that)?[!.]?$/.test(text)) {
        return { action: 'redo' };
    }
    if (/(suggest|show|give)\s*(me\s*)?(3|three|some|multiple)?\s*(looks|styles|options|ideas|variations)/.test(text)) {
        return { action: 'suggest_three' };
    }
    if (/(auto[- ]?match|match\s*(my\s*)?(nft|art|artwork|colors?))/.test(text)) {
        return { action: 'auto_match' };
    }

    const changes = {};

    // Style presets
    if (/\belegant\b|\bclassic\b/.test(text)) {
        Object.assign(changes, { frameMaterial: 'metal-gold', matColor: '#ffffff', qrBorderColor: '#ffd700', borderSize: 2 });
    } else if (/\bmodern\b|\bminimal(ist)?\b/.test(text)) {
        Object.assign(changes, { frameMaterial: 'metal-black', matColor: '#ffffff', qrBorderColor: '#000000', borderSize: 1 });
    } else if (/\bbold\b|\bvibrant\b/.test(text)) {
        Object.assign(changes, { frameMaterial: 'metal-gold', matColor: '#4169e1', qrBorderColor: '#ff0000', borderSize: 2 });
    } else if (/\bvintage\b|\bgallery\b/.test(text)) {
        Object.assign(changes, { frameMaterial: 'wood-walnut', matColor: '#f5f5dc', qrBorderColor: '#cd7f32', borderSize: 3 });
    }

    // Print size (e.g., 24x36, 16 x 20)
    const sizeMatch = text.match(/\b(\d{1,2})\s*[x×]\s*(\d{1,2})\b/);
    if (sizeMatch) {
        const w = parseInt(sizeMatch[1], 10);
        const h = parseInt(sizeMatch[2], 10);
        if (w >= 4 && w <= 40 && h >= 4 && h <= 40) {
            changes.printWidth = w;
            changes.printHeight = h;
        }
    }

    // Relative border adjustments
    if (/(thicker|wider|bigger|increase|more)\s+border|border\s+(thicker|wider|bigger)/.test(text) && !/qr/.test(text)) {
        const idx = BORDER_STEPS.indexOf(state.borderSize);
        changes.borderSize = BORDER_STEPS[Math.min(BORDER_STEPS.length - 1, idx === -1 ? 2 : idx + 1)];
    } else if (/(thinner|narrower|smaller|decrease|less)\s+border|border\s+(thinner|narrower|smaller)/.test(text) && !/qr/.test(text)) {
        const idx = BORDER_STEPS.indexOf(state.borderSize);
        changes.borderSize = BORDER_STEPS[Math.max(0, idx === -1 ? 2 : idx - 1)];
    } else {
        const borderNum = text.match(/(?:border[^\d]{0,12}(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:inch|in|")\s*border)/);
        if (borderNum) {
            const val = parseFloat(borderNum[1] || borderNum[2]);
            if (VALID_BORDER_SIZES.has(val)) changes.borderSize = val;
        }
    }

    // Frame finish & DPI
    if (/\btextured\b|\bbevel(ed)?\b|\bwood\s*grain\b/.test(text)) changes.exportStyle = 'textured';
    else if (/\bflat\b/.test(text)) changes.exportStyle = 'flat';
    if (/\b150\s*dpi\b/.test(text)) changes.exportDpi = 150;
    else if (/\b300\s*dpi\b/.test(text)) changes.exportDpi = 300;

    // Frame material
    if (/\bmatch[- ]mat\b.*frame|frame.*\bmatch[- ]mat\b/.test(text)) changes.frameMaterial = 'match-mat';
    else if (/black\s*wood|wood-black/.test(text)) changes.frameMaterial = 'wood-black';
    else if (/\bwalnut\b/.test(text)) changes.frameMaterial = 'wood-walnut';
    else if (/\boak\b/.test(text)) changes.frameMaterial = 'wood-oak';
    else if (/black\s*metal|metal-black/.test(text)) changes.frameMaterial = 'metal-black';
    else if (/\bgold\s*(?:metal|frame)|frame[^.,;]{0,20}\bgold\b|\bgold\b(?!.*qr)/.test(text) && !/qr[^.,;]{0,20}gold/.test(text)) changes.frameMaterial = 'metal-gold';
    else if (/\bsilver\s*(?:metal|frame)|frame[^.,;]{0,20}\bsilver\b/.test(text)) changes.frameMaterial = 'metal-silver';
    else if (/\bbronze\s*(?:metal|frame)|frame[^.,;]{0,20}\bbronze\b/.test(text)) changes.frameMaterial = 'metal-bronze';

    // Mat color (named or custom hex)
    const matHex = text.match(/mat[^#]{0,18}(#[0-9a-f]{6})|(#[0-9a-f]{6})\s*mat/);
    if (matHex) changes.matColor = (matHex[1] || matHex[2]).toLowerCase();
    else if (/white\s*mat|mat[^.,;]{0,15}white/.test(text)) changes.matColor = '#ffffff';
    else if (/\bcream\b/.test(text)) changes.matColor = '#f5f5dc';
    else if (/black\s*mat|mat[^.,;]{0,15}black/.test(text)) changes.matColor = '#000000';
    else if (/\bcharcoal\b/.test(text)) changes.matColor = '#2c2c2c';
    else if (/brown\s*mat|mat[^.,;]{0,15}brown/.test(text)) changes.matColor = '#8b4513';
    else if (/royal\s*blue|blue\s*mat|mat[^.,;]{0,15}blue/.test(text)) changes.matColor = '#4169e1';
    else if (/\bcrimson\b|red\s*mat|mat[^.,;]{0,15}red/.test(text)) changes.matColor = '#dc143c';

    // QR position
    if (/bottom[- ]left/.test(text)) changes.qrPosition = 'bottom-left';
    else if (/bottom[- ]right/.test(text)) changes.qrPosition = 'bottom-right';
    else if (/bottom[- ]center|center\s*(?:the\s*)?qr|qr[^.,;]{0,20}center/.test(text)) changes.qrPosition = 'bottom-center';

    // QR size (explicit or relative)
    if (/(bigger|larger)\s*qr|qr\s*(bigger|larger)/.test(text)) {
        const idx = QR_SIZE_STEPS.indexOf(state.qrSize);
        changes.qrSize = QR_SIZE_STEPS[Math.min(QR_SIZE_STEPS.length - 1, idx + 1)];
    } else if (/smaller\s*qr|qr\s*smaller/.test(text)) {
        const idx = QR_SIZE_STEPS.indexOf(state.qrSize);
        changes.qrSize = QR_SIZE_STEPS[Math.max(0, idx - 1)];
    } else if (/qr[^.,;]{0,20}\bsmall\b|\bsmall\s*qr/.test(text)) {
        changes.qrSize = 'small';
    } else if (/qr[^.,;]{0,20}\blarge\b|\blarge\s*qr/.test(text)) {
        changes.qrSize = 'large';
    } else if (/qr[^.,;]{0,20}\bmedium\b|\bmedium\s*qr/.test(text)) {
        changes.qrSize = 'medium';
    }

    // QR border width
    if (/qr[^.,;]{0,30}\bthick\b|\bthick\s*qr/.test(text)) changes.qrBorderWidth = 0.2;
    else if (/qr[^.,;]{0,30}\bthin\b|\bthin\s*qr/.test(text)) changes.qrBorderWidth = 0.05;

    // QR border color (named or hex)
    const qrHex = text.match(/qr[^#]{0,25}(#[0-9a-f]{6})/);
    if (qrHex) changes.qrBorderColor = qrHex[1].toLowerCase();
    else if (/qr[^.,;]{0,30}match[- ]mat/.test(text)) changes.qrBorderColor = 'match-mat';
    else if (/qr[^.,;]{0,30}\bgold\b|\bgold\s*qr/.test(text)) changes.qrBorderColor = '#ffd700';
    else if (/qr[^.,;]{0,30}\bsilver\b|\bsilver\s*qr/.test(text)) changes.qrBorderColor = '#c0c0c0';
    else if (/qr[^.,;]{0,30}\bwhite\b|\bwhite\s*qr/.test(text)) changes.qrBorderColor = '#ffffff';
    else if (/qr[^.,;]{0,30}\bblack\b|\bblack\s*qr/.test(text)) changes.qrBorderColor = '#000000';
    else if (/qr[^.,;]{0,30}\bbronze\b|\bbronze\s*qr/.test(text)) changes.qrBorderColor = '#cd7f32';
    else if (/qr[^.,;]{0,30}\bred\b|\bred\s*qr/.test(text)) changes.qrBorderColor = '#ff0000';
    else if (/qr[^.,;]{0,30}\bblue\b|\bblue\s*qr/.test(text)) changes.qrBorderColor = '#0000ff';

    if (Object.keys(changes).length > 0) {
        return { action: 'apply', changes };
    }
    return null;
}

async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    addChatMessage('user', message);
    input.value = '';

    // 1. Try instant local command handling first (zero API key, zero latency!)
    const localResult = parseLocalCommand(message);
    if (localResult) {
        if (localResult.action === 'undo') {
            const didUndo = await undoFrameChange();
            addChatMessage('assistant', didUndo ? '↩️ Undid the last frame change.' : 'Nothing to undo yet.');
            return;
        }
        if (localResult.action === 'redo') {
            const didRedo = await redoFrameChange();
            addChatMessage('assistant', didRedo ? '↪️ Redid the frame change.' : 'Nothing to redo.');
            return;
        }
        if (localResult.action === 'auto_match') {
            await runAutoMatchArtwork(true);
            return;
        }
        if (localResult.action === 'suggest_three') {
            // If user configured an LLM key, let the LLM generate bespoke creative cards; otherwise use instant artwork-palette cards
            const hasLlmConfigured = aiConfig.provider === 'local' || Boolean(aiConfig.apiKey);
            if (!hasLlmConfigured) {
                await runAutoMatchArtwork(false);
                return;
            }
        } else if (localResult.action === 'apply') {
            const diffChips = await applyFrameChanges(localResult.changes);
            aiChatHistory.push({ role: 'user', content: message }, { role: 'assistant', content: `Updated: ${diffChips.join(', ')}` });
            if (aiChatHistory.length > 20) aiChatHistory = aiChatHistory.slice(-20);
            addChatMessage('assistant', diffChips.length ? 'Done! Updated your frame live.' : 'Your frame already had those settings.', {
                diffChips,
                canUndo: diffChips.length > 0
            });
            return;
        }
    }

    // 2. Open-ended creative prompt → use configured LLM (with Vision + multi-turn memory + structured output)
    const requiresApiKey = aiConfig.provider !== 'local';
    if (requiresApiKey && !aiConfig.apiKey) {
        const suggestions = generateArtworkStyleSuggestions(state.artworkAnalysis);
        renderStyleSuggestionsTray(suggestions);
        addChatMessage(
            'assistant',
            'I work offline for direct commands (like "24x36 walnut frame with black mat" or "thicker border") and generated 3 artwork-matched looks above. For open-ended creative styling or Vision analysis, add an API key under ⚙️ API / Vision.'
        );
        return;
    }

    if (!rateLimiter.canMakeCall()) {
        addChatMessage('error', 'Rate limit exceeded (12 requests/minute). Please wait a moment and try again.');
        return;
    }

    rateLimiter.recordCall();
    setChatLoading(true);

    try {
        const result = await callLLM(message);
        const diffChips = result.changes ? await applyFrameChanges(result.changes) : [];
        if (Array.isArray(result.suggestions) && result.suggestions.length > 0) {
            renderStyleSuggestionsTray(result.suggestions);
        }

        const replyText = result.reply || (diffChips.length ? 'Updated your frame settings!' : 'Done.');
        aiChatHistory.push({ role: 'user', content: message }, { role: 'assistant', content: replyText });
        if (aiChatHistory.length > 20) aiChatHistory = aiChatHistory.slice(-20);

        addChatMessage('assistant', replyText, {
            diffChips,
            canUndo: diffChips.length > 0
        });
    } catch (error) {
        addChatMessage('error', `Error: ${error.message}`);
    } finally {
        setChatLoading(false);
    }
}

function addChatMessage(type, content, options = {}) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;

    const label = document.createElement('strong');
    label.textContent = type === 'user' ? 'You: ' : type === 'assistant' ? 'AI Stylist: ' : 'Error: ';
    messageDiv.appendChild(label);

    const lines = String(content).split('\n');
    lines.forEach((line, idx) => {
        if (idx > 0) messageDiv.appendChild(document.createElement('br'));
        messageDiv.appendChild(document.createTextNode(line));
    });

    if (Array.isArray(options.diffChips) && options.diffChips.length > 0) {
        const pillsRow = document.createElement('div');
        pillsRow.className = 'change-pills-row';
        options.diffChips.forEach(chipText => {
            const pill = document.createElement('span');
            pill.className = 'change-pill';
            pill.textContent = chipText;
            pillsRow.appendChild(pill);
        });
        if (options.canUndo) {
            const undoBtn = document.createElement('button');
            undoBtn.className = 'inline-undo-btn';
            undoBtn.type = 'button';
            undoBtn.textContent = '↩️ Undo';
            undoBtn.addEventListener('click', async () => {
                await undoFrameChange();
                undoBtn.disabled = true;
                undoBtn.textContent = 'Undone';
            });
            pillsRow.appendChild(undoBtn);
        }
        messageDiv.appendChild(pillsRow);
    }

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function setChatLoading(loading) {
    document.getElementById('sendBtnText')?.classList.toggle('hidden', loading);
    document.getElementById('sendBtnLoader')?.classList.toggle('hidden', !loading);
    const btn = document.getElementById('sendChatBtn');
    if (btn) btn.disabled = loading;
}

const FRAME_CHANGE_SCHEMA = {
    type: 'object',
    properties: {
        printWidth: { type: 'number' },
        printHeight: { type: 'number' },
        borderSize: { type: 'number', enum: [0.5, 1, 2, 3, 4] },
        frameMaterial: { type: 'string', enum: ['wood-black', 'wood-walnut', 'wood-oak', 'metal-gold', 'metal-silver', 'metal-bronze', 'metal-black', 'match-mat'] },
        exportStyle: { type: 'string', enum: ['flat', 'textured'] },
        matColor: { type: 'string', description: 'Hex color like #ffffff or artwork-matched #RRGGBB' },
        qrPosition: { type: 'string', enum: ['bottom-left', 'bottom-center', 'bottom-right'] },
        qrSize: { type: 'string', enum: ['small', 'medium', 'large'] },
        qrBorderColor: { type: 'string', description: 'Hex color #RRGGBB or "match-mat"' },
        qrBorderWidth: { type: 'number', enum: [0.05, 0.1, 0.15, 0.2] }
    }
};

function buildSystemPrompt() {
    const paletteContext = state.artworkAnalysis
        ? `\nArtwork color analysis:\n- Dominant palette: ${state.artworkAnalysis.palette.join(', ')}\n- Accent color: ${state.artworkAnalysis.accent}\n- Overall tone: ${state.artworkAnalysis.isDark ? 'dark' : 'light'}, ${state.artworkAnalysis.isWarm ? 'warm' : 'cool'}`
        : '';

    return `You are an expert art framer & AI stylist inside NFT Frame Studio.
NFT Title: ${state.nftData?.name || 'Artwork'}
Current settings:
- Print Size: ${state.selectedSize.width}x${state.selectedSize.height} inches
- Border Size: ${state.borderSize} inches
- Frame Material: ${state.frameMaterial}
- Export Finish: ${state.exportStyle}
- Mat Board Color: ${state.matColor}
- QR Position: ${state.qrPosition}, Size: ${state.qrSize}, Border Color: ${state.qrBorderColor}, Border Width: ${state.qrBorderWidth}${paletteContext}

Valid options:
- borderSize: 0.5, 1, 2, 3, 4
- frameMaterial: wood-black, wood-walnut, wood-oak, metal-gold, metal-silver, metal-bronze, metal-black, match-mat
- exportStyle: flat, textured
- matColor: any #RRGGBB hex (presets: #ffffff, #f5f5dc, #000000, #2c2c2c, #8b4513, #4169e1, #dc143c, or custom hex matched to the artwork)
- qrPosition: bottom-left, bottom-center, bottom-right
- qrSize: small, medium, large
- qrBorderColor: any #RRGGBB hex or "match-mat"
- qrBorderWidth: 0.05, 0.1, 0.15, 0.2

Always respond as valid JSON with this shape:
{
  "reply": "Short helpful explanation of your styling choice",
  "changes": { /* only keys to immediately apply, or {} if only suggesting options */ },
  "suggestions": [ /* optional array of up to 3 distinct looks: { "name": "...", "description": "...", "changes": { ... } } */ ]
}`;
}

function parseStructuredLLMOutput(rawText) {
    if (rawText && typeof rawText === 'object') return rawText;
    const str = String(rawText || '').trim();

    // Try extracting pure JSON or fenced ```json ... ```
    const fenced = str.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1].trim() : str;

    try {
        const parsed = JSON.parse(candidate);
        if (parsed && typeof parsed === 'object') {
            return {
                reply: parsed.reply || parsed.response || 'Updated your frame.',
                changes: parsed.changes || {},
                suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : []
            };
        }
    } catch (_) {
        // Try finding first JSON object inside text
        const objMatch = str.match(/\{[\s\S]*\}/);
        if (objMatch) {
            try {
                const parsed = JSON.parse(objMatch[0]);
                return {
                    reply: parsed.reply || parsed.response || 'Updated your frame.',
                    changes: parsed.changes || parsed,
                    suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : []
                };
            } catch (_) {}
        }
    }

    // Final fallback: run local regex parser on text
    const local = parseLocalCommand(str);
    return {
        reply: str,
        changes: local?.changes || {},
        suggestions: []
    };
}

async function callLLM(userMessage) {
    const systemPrompt = buildSystemPrompt();
    const recentHistory = aiChatHistory.slice(-8);

    if (aiConfig.provider === 'openai') {
        return await callOpenAI(systemPrompt, recentHistory, userMessage);
    } else if (aiConfig.provider === 'anthropic') {
        return await callAnthropic(systemPrompt, recentHistory, userMessage);
    } else if (aiConfig.provider === 'huggingface') {
        return await callHuggingFace(systemPrompt, recentHistory, userMessage);
    } else if (aiConfig.provider === 'local') {
        return await callOllama(systemPrompt, recentHistory, userMessage);
    }
    throw new Error(`Unsupported AI provider: ${aiConfig.provider}`);
}

async function callOpenAI(systemPrompt, history, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.openai;
    const useVision = aiConfig.enableVision && Boolean(state.artworkAnalysis?.thumbnailDataUrl);

    const userContent = useVision
        ? [
            { type: 'text', text: userMessage },
            { type: 'image_url', image_url: { url: state.artworkAnalysis.thumbnailDataUrl, detail: 'low' } }
        ]
        : userMessage;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${aiConfig.apiKey}`
        },
        body: JSON.stringify({
            model,
            response_format: { type: 'json_object' },
            messages: [
                { role: 'system', content: systemPrompt },
                ...history,
                { role: 'user', content: userContent }
            ],
            temperature: 0.5
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `OpenAI API error (${response.status})`);
    }

    const data = await response.json();
    return parseStructuredLLMOutput(data.choices?.[0]?.message?.content);
}

async function callAnthropic(systemPrompt, history, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.anthropic;
    const useVision = aiConfig.enableVision && Boolean(state.artworkAnalysis?.thumbnailDataUrl);

    const userContent = useVision
        ? [
            {
                type: 'image',
                source: {
                    type: 'base64',
                    media_type: 'image/jpeg',
                    data: state.artworkAnalysis.thumbnailDataUrl.split(',')[1]
                }
            },
            { type: 'text', text: userMessage }
        ]
        : userMessage;

    const tools = [{
        name: 'style_nft_frame',
        description: 'Apply frame setting changes and/or propose up to 3 clickable frame style suggestions for the NFT.',
        input_schema: {
            type: 'object',
            properties: {
                reply: { type: 'string', description: 'Short friendly explanation for the user' },
                changes: FRAME_CHANGE_SCHEMA,
                suggestions: {
                    type: 'array',
                    maxItems: 3,
                    items: {
                        type: 'object',
                        properties: {
                            name: { type: 'string' },
                            description: { type: 'string' },
                            changes: FRAME_CHANGE_SCHEMA
                        },
                        required: ['name', 'changes']
                    }
                }
            },
            required: ['reply']
        }
    }];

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
            tools,
            tool_choice: { type: 'tool', name: 'style_nft_frame' },
            messages: [
                ...history,
                { role: 'user', content: userContent }
            ]
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `Anthropic API error (${response.status})`);
    }

    const data = await response.json();
    const toolBlock = (data.content || []).find(b => b.type === 'tool_use');
    if (toolBlock?.input) {
        return {
            reply: toolBlock.input.reply || 'Updated your frame.',
            changes: toolBlock.input.changes || {},
            suggestions: Array.isArray(toolBlock.input.suggestions) ? toolBlock.input.suggestions : []
        };
    }
    const textBlock = (data.content || []).find(b => b.type === 'text');
    return parseStructuredLLMOutput(textBlock?.text || '');
}

async function callHuggingFace(systemPrompt, history, userMessage) {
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
                ...history,
                { role: 'user', content: userMessage }
            ],
            max_tokens: 550,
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
    return parseStructuredLLMOutput(data.choices?.[0]?.message?.content);
}

async function callOllama(systemPrompt, history, userMessage) {
    const model = aiConfig.model || DEFAULT_MODELS.local;
    const transcript = history.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n');
    const response = await fetch(`${aiConfig.localUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model,
            format: 'json',
            prompt: `${systemPrompt}\n\n${transcript}\nUser: ${userMessage}\nAssistant:`,
            stream: false
        })
    });

    if (!response.ok) {
        throw new Error('Ollama connection error. Make sure Ollama is running and CORS is enabled.');
    }

    const data = await response.json();
    return parseStructuredLLMOutput(data.response);
}

async function applyFrameChanges(changes) {
    if (!changes || typeof changes !== 'object') return [];
    const before = captureFrameSnapshot();

    const w = Number(changes.printWidth);
    const h = Number(changes.printHeight);
    if (w >= 4 && w <= 40 && h >= 4 && h <= 40) {
        state.selectedSize = { width: w, height: h };
    }
    if (changes.borderSize !== undefined && VALID_BORDER_SIZES.has(Number(changes.borderSize))) {
        state.borderSize = Number(changes.borderSize);
    }
    if (VALID_FRAME_MATERIALS.has(changes.frameMaterial)) {
        state.frameMaterial = changes.frameMaterial;
    }
    if (VALID_EXPORT_STYLES.has(changes.exportStyle)) {
        state.exportStyle = changes.exportStyle;
    }
    if (changes.exportDpi === 150 || changes.exportDpi === 300) {
        state.exportDpi = changes.exportDpi;
    }
    if (typeof changes.matColor === 'string' && HEX_COLOR_RE.test(changes.matColor.trim())) {
        state.matColor = changes.matColor.trim().toLowerCase();
    }
    if (VALID_QR_POSITIONS.has(changes.qrPosition)) {
        state.qrPosition = changes.qrPosition;
    }
    if (VALID_QR_SIZES.has(changes.qrSize)) {
        state.qrSize = changes.qrSize;
    }
    if (typeof changes.qrBorderColor === 'string') {
        const qrCol = changes.qrBorderColor.trim().toLowerCase();
        if (qrCol === 'match-mat' || HEX_COLOR_RE.test(qrCol)) {
            state.qrBorderColor = qrCol;
        }
    }
    if (changes.qrBorderWidth !== undefined && VALID_QR_BORDER_WIDTHS.has(Number(changes.qrBorderWidth))) {
        state.qrBorderWidth = Number(changes.qrBorderWidth);
    }

    const after = captureFrameSnapshot();
    const diffChips = computeDiffChips(before, after);

    if (diffChips.length > 0) {
        pushUndoSnapshot(before);
    }

    syncUIWithState();
    if (state.nftData && diffChips.length > 0) {
        await generatePreview();
    }
    return diffChips;
}

// ==================== MULTI-WALLET CONNECTION & OWNERSHIP PROOF ====================

const detectedEip6963Wallets = new Map();
let connectedWallet = null; // { address, provider, name, icon, chainId, type }
let walletModalIntent = 'connect'; // 'connect' | 'browse' | 'sign'
let currentWcUri = '';
let pendingWcProvider = null;

const CHAIN_ID_TO_NETWORK = {
    1: 'ethereum',
    137: 'polygon',
    8453: 'base',
    42161: 'arbitrum',
    10: 'optimism'
};

function shortenAddress(address) {
    if (!address || address.length < 10) return address || '';
    return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function initWalletDiscovery() {
    window.addEventListener('eip6963:announceProvider', (event) => {
        const detail = event?.detail;
        if (!detail?.info || !detail?.provider) return;
        const key = detail.info.rdns || detail.info.uuid || detail.info.name;
        if (!detectedEip6963Wallets.has(key)) {
            detectedEip6963Wallets.set(key, detail);
            renderDetectedWallets();
        }
    });
    window.dispatchEvent(new Event('eip6963:requestProvider'));
}

function renderDetectedWallets() {
    const section = document.getElementById('detectedWalletsSection');
    const list = document.getElementById('detectedWalletsList');
    if (!section || !list) return;

    list.replaceChildren();
    if (detectedEip6963Wallets.size === 0) {
        section.classList.add('hidden');
        return;
    }

    section.classList.remove('hidden');
    detectedEip6963Wallets.forEach((detail, key) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wallet-option-btn';

        const iconWrap = document.createElement('span');
        iconWrap.className = 'wallet-option-icon';
        if (detail.info.icon && (detail.info.icon.startsWith('data:image/') || detail.info.icon.startsWith('https://'))) {
            const img = document.createElement('img');
            img.src = detail.info.icon;
            img.alt = detail.info.name;
            iconWrap.appendChild(img);
        } else {
            iconWrap.textContent = '🦊';
        }

        const copy = document.createElement('div');
        copy.className = 'wallet-option-copy';

        const title = document.createElement('div');
        title.className = 'wallet-option-title';
        title.textContent = detail.info.name || 'Browser Wallet';

        const pill = document.createElement('span');
        pill.className = 'wallet-pill wallet-pill-detected';
        pill.textContent = 'Detected';
        title.appendChild(pill);

        const sub = document.createElement('div');
        sub.className = 'wallet-option-sub';
        sub.textContent = 'Ready in this browser — 1-click connect';

        copy.appendChild(title);
        copy.appendChild(sub);
        btn.appendChild(iconWrap);
        btn.appendChild(copy);

        btn.addEventListener('click', () => walletPickerSelect('eip6963', key));
        list.appendChild(btn);
    });
}

function updateWalletSessionUI() {
    const connectBtn = document.getElementById('headerConnectWalletBtn');
    const pill = document.getElementById('headerWalletConnected');
    const badge = document.getElementById('headerWalletBadge');
    const tabConnectBtn = document.getElementById('walletTabConnectBtn');
    const proofBtn = document.getElementById('connectWalletBtn');
    const switchBtn = document.getElementById('switchWalletProofBtn');

    if (connectedWallet?.address) {
        const shortAddr = shortenAddress(connectedWallet.address);
        connectBtn?.classList.add('hidden');
        pill?.classList.remove('hidden');
        if (badge) {
            badge.textContent = `${connectedWallet.icon || '🔗'} ${shortAddr}`;
            badge.title = `${connectedWallet.name || 'Wallet'}: ${connectedWallet.address}`;
        }
        if (tabConnectBtn) {
            tabConnectBtn.textContent = `🖼️ Load NFTs from Connected Wallet (${shortAddr})`;
        }
        if (proofBtn && !state.ownershipProof) {
            proofBtn.textContent = `✍️ Sign Proof with ${shortAddr}`;
        }
        switchBtn?.classList.remove('hidden');
    } else {
        connectBtn?.classList.remove('hidden');
        pill?.classList.add('hidden');
        if (tabConnectBtn) {
            tabConnectBtn.textContent = '🔗 Connect Wallet to Load Your NFTs';
        }
        if (proofBtn && !state.ownershipProof) {
            proofBtn.textContent = '🔗 Connect Wallet & Sign Proof';
        }
        switchBtn?.classList.add('hidden');
    }
}

function browseConnectedWalletNFTs() {
    if (!connectedWallet?.address) {
        openWalletPicker('browse');
        return;
    }
    switchTab('wallet');
    const addrEl = document.getElementById('walletAddress');
    const netEl = document.getElementById('walletNetwork');
    if (addrEl) addrEl.value = connectedWallet.address;
    if (netEl && connectedWallet.chainId && CHAIN_ID_TO_NETWORK[connectedWallet.chainId]) {
        netEl.value = CHAIN_ID_TO_NETWORK[connectedWallet.chainId];
    }
    document.getElementById('nft-input-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    loadWalletNFTs();
}

function disconnectWalletSession() {
    if (connectedWallet?.provider && typeof connectedWallet.provider.disconnect === 'function') {
        try { connectedWallet.provider.disconnect(); } catch (_) {}
    }
    connectedWallet = null;
    updateWalletSessionUI();
}

function buildCanonicalProofMessage({ network, contract, tokenId, timestamp }) {
    return [
        'NFT Frame Studio Ownership Proof',
        `Network: ${network}`,
        `Contract: ${contract}`,
        `Token ID: ${tokenId}`,
        `Timestamp: ${timestamp}`
    ].join('\n');
}

function openWalletPicker(intent = 'connect') {
    walletModalIntent = intent;
    window.dispatchEvent(new Event('eip6963:requestProvider'));
    renderDetectedWallets();

    const modal = document.getElementById('walletPickerModal');
    const titleEl = document.getElementById('walletPickerTitle');
    const subtitleEl = document.getElementById('walletPickerSubtitle');
    const wcInput = document.getElementById('walletConnectProjectIdInput');
    const wcBox = document.getElementById('wcProjectIdBox');
    const wcHint = document.getElementById('wcProjectIdHint');

    if (titleEl) {
        titleEl.textContent = intent === 'sign' ? 'Connect Wallet to Sign Proof' : 'Connect a Wallet';
    }
    if (subtitleEl) {
        subtitleEl.textContent = intent === 'sign'
            ? 'Choose your wallet to sign a gas-free ownership proof for this NFT'
            : 'Connect with WalletConnect, Coinbase, MetaMask, Phantom, Rainbow, Trust & more';
    }
    if (wcInput) wcInput.value = localStorage.getItem('wc_project_id') || '';
    wcBox?.classList.remove('needs-attention');
    if (wcHint) {
        wcHint.textContent = 'Required once for WalletConnect QR / mobile deep-link pairing. Coinbase Wallet & browser extensions work without an ID.';
    }
    if (modal) modal.style.display = 'flex';
}

function showWalletModal() {
    openWalletPicker('sign');
}

function closeWalletModal() {
    const modal = document.getElementById('walletPickerModal');
    if (modal) modal.style.display = 'none';
}

function hideWcQrModal() {
    const modal = document.getElementById('wcQrModal');
    if (modal) modal.style.display = 'none';
}

function closeWcQrModal() {
    hideWcQrModal();
    if (pendingWcProvider) {
        try { pendingWcProvider.disconnect(); } catch (_) {}
        pendingWcProvider = null;
    }
}

async function copyWcPairingUri() {
    if (!currentWcUri) return;
    const btn = document.getElementById('copyWcUriBtn');
    try {
        await navigator.clipboard.writeText(currentWcUri);
        if (btn) {
            btn.textContent = '✓ Pairing URI Copied!';
            setTimeout(() => { btn.textContent = '📋 Copy Pairing URI'; }, 2000);
        }
    } catch (_) {
        showError('Could not copy pairing URI automatically.');
    }
}

async function connectWalletAndSign() {
    if (!state.nftData || state.nftData.isCustomImage) {
        showError('Please load an on-chain NFT first before signing ownership proof.');
        return;
    }

    if (connectedWallet?.provider && connectedWallet?.address) {
        const btn = document.getElementById('connectWalletBtn');
        const originalText = btn ? btn.textContent : '';
        if (btn) btn.disabled = true;
        try {
            await doSignMessage(connectedWallet.provider, connectedWallet.address, btn);
        } catch (error) {
            console.error('Wallet signing error:', error);
            if (error.code === 4001 || error.message?.includes('User rejected')) {
                showError('Signature rejected. Please approve the signature request in your wallet.');
            } else {
                showError('Failed to sign with connected wallet: ' + error.message);
            }
            if (btn) {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        }
        return;
    }

    openWalletPicker('sign');
}

function findEip6963Provider(matchFn) {
    for (const detail of detectedEip6963Wallets.values()) {
        if (matchFn(detail.info, detail.provider)) return detail;
    }
    return null;
}

function findInjectedProvider(flagName) {
    if (!window.ethereum) return null;
    if (Array.isArray(window.ethereum.providers)) {
        const match = window.ethereum.providers.find((p) => p && p[flagName]);
        if (match) return match;
    }
    return window.ethereum[flagName] ? window.ethereum : null;
}

function highlightWcProjectIdInput(walletLabel = 'WalletConnect') {
    const wcBox = document.getElementById('wcProjectIdBox');
    const wcInput = document.getElementById('walletConnectProjectIdInput');
    const wcHint = document.getElementById('wcProjectIdHint');
    wcBox?.classList.add('needs-attention');
    if (wcHint) {
        wcHint.textContent = `${walletLabel} uses WalletConnect v2 — paste a free Project ID from cloud.reown.com above, then click ${walletLabel} again (or use Coinbase Wallet / an installed browser extension with zero setup).`;
    }
    wcInput?.focus();
    wcBox?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function getActiveChainId(provider) {
    try {
        const raw = await provider.request({ method: 'eth_chainId' });
        return typeof raw === 'number' ? raw : parseInt(raw, 16);
    } catch (_) {
        return null;
    }
}

function setConnectedWalletSession(session) {
    connectedWallet = session;
    const prov = session.provider;
    if (prov && typeof prov.on === 'function' && !prov._nftFrameListenersBound) {
        prov._nftFrameListenersBound = true;
        prov.on('accountsChanged', (accounts) => {
            if (!accounts || accounts.length === 0) {
                connectedWallet = null;
            } else if (connectedWallet && connectedWallet.provider === prov) {
                connectedWallet.address = accounts[0];
            }
            updateWalletSessionUI();
        });
        prov.on('chainChanged', (chainHex) => {
            if (connectedWallet && connectedWallet.provider === prov) {
                connectedWallet.chainId = typeof chainHex === 'number' ? chainHex : parseInt(chainHex, 16);
            }
        });
        prov.on('disconnect', () => {
            if (connectedWallet && connectedWallet.provider === prov) {
                connectedWallet = null;
                updateWalletSessionUI();
            }
        });
    }
    updateWalletSessionUI();
}

async function walletPickerSelect(option, eip6963Key = null) {
    const wcInput = document.getElementById('walletConnectProjectIdInput');
    if (wcInput && wcInput.value.trim()) {
        localStorage.setItem('wc_project_id', wcInput.value.trim());
    }

    // Check inline before closing modal if WalletConnect is needed and no Project ID is configured
    const needsWcFallback = (opt) => {
        if (opt === 'walletconnect') return true;
        if (opt === 'rainbow') return !findEip6963Provider((i) => /rainbow/i.test(i.name || i.rdns || '')) && !findInjectedProvider('isRainbow');
        if (opt === 'trust') return !findEip6963Provider((i) => /trust/i.test(i.name || i.rdns || '')) && !window.trustwallet && !findInjectedProvider('isTrust');
        return false;
    };

    if (needsWcFallback(option) && !(localStorage.getItem('wc_project_id') || '').trim()) {
        const names = { walletconnect: 'WalletConnect', rainbow: 'Rainbow Mobile', trust: 'Trust Wallet Mobile' };
        highlightWcProjectIdInput(names[option] || 'WalletConnect');
        return;
    }

    closeWalletModal();
    hideError();

    const activeBtn = walletModalIntent === 'sign'
        ? document.getElementById('connectWalletBtn')
        : (walletModalIntent === 'browse' ? document.getElementById('walletTabConnectBtn') : document.getElementById('headerConnectWalletBtn'));
    const originalText = activeBtn ? activeBtn.textContent : '';
    if (activeBtn) activeBtn.disabled = true;

    try {
        let session;
        switch (option) {
            case 'eip6963':
                session = await connectWithEip6963Wallet(eip6963Key, activeBtn);
                break;
            case 'metamask':
                session = await connectWithMetaMask(activeBtn);
                break;
            case 'phantom':
                session = await connectWithPhantom(activeBtn);
                break;
            case 'rainbow':
                session = await connectWithRainbow(activeBtn);
                break;
            case 'trust':
                session = await connectWithTrustWallet(activeBtn);
                break;
            case 'coinbase':
                session = await connectWithCoinbaseWallet(activeBtn);
                break;
            case 'walletconnect':
                session = await connectWithWalletConnect(activeBtn, 'Connect with WalletConnect');
                break;
            case 'browser':
            default:
                session = await connectWithBrowserWallet(activeBtn);
                break;
        }

        if (!session?.address) throw new Error('No wallet account was returned.');

        setConnectedWalletSession(session);

        if (walletModalIntent === 'sign') {
            await doSignMessage(session.provider, session.address, activeBtn);
        } else {
            if (activeBtn) activeBtn.disabled = false;
            updateWalletSessionUI();
            browseConnectedWalletNFTs();
        }
    } catch (error) {
        console.error('Wallet connection error:', error);
        if (error.code === 4001 || error.message?.includes('User rejected')) {
            showError('Request rejected in wallet. Please approve to continue.');
        } else {
            showError('Wallet connection failed: ' + error.message);
        }
        if (activeBtn) {
            activeBtn.textContent = originalText;
            activeBtn.disabled = false;
        }
        updateWalletSessionUI();
    }
}

async function connectWithEip6963Wallet(key, btn) {
    const detail = detectedEip6963Wallets.get(key);
    if (!detail) throw new Error('Selected browser wallet is no longer available.');
    if (btn) btn.textContent = `⏳ Connecting ${detail.info.name}…`;
    const accounts = await detail.provider.request({ method: 'eth_requestAccounts' });
    const chainId = await getActiveChainId(detail.provider);
    return {
        address: accounts[0],
        provider: detail.provider,
        name: detail.info.name || 'Browser Wallet',
        icon: '🦊',
        chainId,
        type: 'eip6963'
    };
}

async function connectWithMetaMask(btn) {
    const eip = findEip6963Provider((i) => i.rdns === 'io.metamask' || /metamask/i.test(i.name || ''));
    const provider = eip?.provider || findInjectedProvider('isMetaMask');
    if (provider) {
        if (btn) btn.textContent = '⏳ Connecting MetaMask…';
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const chainId = await getActiveChainId(provider);
        return { address: accounts[0], provider, name: 'MetaMask', icon: '🦊', chainId, type: 'metamask' };
    }
    if ((localStorage.getItem('wc_project_id') || '').trim()) {
        return await connectWithWalletConnect(btn, 'Connect MetaMask Mobile');
    }
    if (isMobileDevice) {
        window.location.href = `https://metamask.app.link/dapp/${window.location.host}${window.location.pathname}`;
        throw new Error('Opening MetaMask Mobile…');
    }
    throw new Error('MetaMask extension not detected. Install MetaMask or use WalletConnect / Coinbase Wallet.');
}

async function connectWithPhantom(btn) {
    const eip = findEip6963Provider((i) => i.rdns === 'app.phantom' || /phantom/i.test(i.name || ''));
    const provider = eip?.provider || window.phantom?.ethereum || findInjectedProvider('isPhantom');
    if (!provider) {
        if ((localStorage.getItem('wc_project_id') || '').trim()) {
            return await connectWithWalletConnect(btn, 'Connect Phantom');
        }
        throw new Error('Phantom EVM wallet not detected. Install the Phantom browser extension (with Ethereum/Base/Polygon enabled) or use WalletConnect.');
    }
    if (btn) btn.textContent = '⏳ Connecting Phantom…';
    const accounts = await provider.request({ method: 'eth_requestAccounts' });
    const chainId = await getActiveChainId(provider);
    return { address: accounts[0], provider, name: 'Phantom', icon: '👻', chainId, type: 'phantom' };
}

async function connectWithRainbow(btn) {
    const eip = findEip6963Provider((i) => /rainbow/i.test(i.rdns || i.name || ''));
    const provider = eip?.provider || findInjectedProvider('isRainbow');
    if (provider) {
        if (btn) btn.textContent = '⏳ Connecting Rainbow…';
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const chainId = await getActiveChainId(provider);
        return { address: accounts[0], provider, name: 'Rainbow', icon: '🌈', chainId, type: 'rainbow' };
    }
    return await connectWithWalletConnect(btn, 'Connect Rainbow Wallet');
}

async function connectWithTrustWallet(btn) {
    const eip = findEip6963Provider((i) => /trust/i.test(i.rdns || i.name || ''));
    const provider = eip?.provider || window.trustwallet || findInjectedProvider('isTrust');
    if (provider) {
        if (btn) btn.textContent = '⏳ Connecting Trust Wallet…';
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const chainId = await getActiveChainId(provider);
        return { address: accounts[0], provider, name: 'Trust Wallet', icon: '🛡️', chainId, type: 'trust' };
    }
    return await connectWithWalletConnect(btn, 'Connect Trust Wallet');
}

async function connectWithBrowserWallet(btn) {
    if (!window.ethereum) {
        throw new Error('No browser wallet extension detected. Try Coinbase Wallet (instant QR) or WalletConnect.');
    }
    if (btn) btn.textContent = '⏳ Connecting browser wallet…';
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    const chainId = await getActiveChainId(window.ethereum);
    return { address: accounts[0], provider: window.ethereum, name: 'Browser Wallet', icon: '🌐', chainId, type: 'browser' };
}

async function connectWithCoinbaseWallet(btn) {
    const eip = findEip6963Provider((i) => i.rdns === 'com.coinbase.wallet' || /coinbase/i.test(i.name || ''));
    const injectedCb = eip?.provider || findInjectedProvider('isCoinbaseWallet');
    if (injectedCb) {
        if (btn) btn.textContent = '⏳ Connecting Coinbase Wallet…';
        const accounts = await injectedCb.request({ method: 'eth_requestAccounts' });
        const chainId = await getActiveChainId(injectedCb);
        return { address: accounts[0], provider: injectedCb, name: 'Coinbase Wallet', icon: '🔵', chainId, type: 'coinbase' };
    }

    if (typeof CoinbaseWalletSDK === 'undefined') {
        throw new Error('Coinbase Wallet SDK failed to load. Please refresh the page and try again.');
    }
    if (btn) btn.textContent = '⏳ Opening Coinbase / Base Wallet…';

    const preferredNet = document.getElementById('walletNetwork')?.value || state.network || 'ethereum';
    const netConfig = METADATA_STANDARDS[preferredNet] || METADATA_STANDARDS.ethereum;
    const sdk = new CoinbaseWalletSDK({
        appName: 'NFT Frame Studio',
        appLogoUrl: window.location.origin + '/favicon.ico'
    });
    const ethereum = sdk.makeWeb3Provider(netConfig.rpcUrls[0], netConfig.chainId);
    const accounts = await ethereum.enable();
    const chainId = await getActiveChainId(ethereum);
    return { address: accounts[0], provider: ethereum, name: 'Coinbase / Base Wallet', icon: '🔵', chainId, type: 'coinbase' };
}

async function connectWithWalletConnect(btn, modalTitle = 'Connect with WalletConnect') {
    const WCProvider =
        window.WalletConnectEthereumProvider ||
        (window.WalletConnectProvider && window.WalletConnectProvider.default) ||
        window.EthereumProvider;

    if (!WCProvider) {
        throw new Error('WalletConnect library failed to load. Please refresh the page and try again.');
    }

    const projectId = (localStorage.getItem('wc_project_id') || '').trim();
    if (!projectId) {
        openWalletPicker(walletModalIntent);
        highlightWcProjectIdInput('WalletConnect');
        throw new Error('WalletConnect requires a free Project ID from cloud.reown.com.');
    }

    if (btn) btn.textContent = '⏳ Preparing WalletConnect…';
    const preferredNet = document.getElementById('walletNetwork')?.value || state.network || 'ethereum';
    const netConfig = METADATA_STANDARDS[preferredNet] || METADATA_STANDARDS.ethereum;

    const provider = await WCProvider.init({
        projectId,
        chains: [netConfig.chainId],
        optionalChains: [1, 137, 8453, 42161, 10],
        showQrModal: false,
        metadata: {
            name: 'NFT Frame Studio',
            description: 'Create custom museum-ready frames for your NFTs',
            url: window.location.origin,
            icons: []
        }
    });

    pendingWcProvider = provider;
    provider.on('display_uri', (uri) => showWcQrCode(uri, modalTitle));
    provider.on('connect', () => {
        const statusEl = document.getElementById('wcQrStatus');
        if (statusEl) statusEl.textContent = '✓ Connected!';
    });

    if (btn) btn.textContent = '⏳ Waiting for wallet…';
    await provider.connect();
    pendingWcProvider = null;
    hideWcQrModal();

    const accounts = provider.accounts;
    if (!accounts || accounts.length === 0) throw new Error('No accounts returned from WalletConnect.');

    const chainId = await getActiveChainId(provider);
    return {
        address: accounts[0],
        provider,
        name: 'WalletConnect',
        icon: '🔗',
        chainId,
        type: 'walletconnect'
    };
}

function showWcQrCode(uri, title) {
    currentWcUri = uri;
    const modal = document.getElementById('wcQrModal');
    const container = document.getElementById('wcQrContainer');
    const copyBtn = document.getElementById('copyWcUriBtn');
    const deepLinksWrap = document.getElementById('wcDeepLinks');
    const deepLinksRow = document.getElementById('wcDeepLinksRow');

    document.getElementById('wcQrTitle').textContent = title;
    document.getElementById('wcQrStatus').textContent = 'Waiting for wallet to connect…';
    if (copyBtn) copyBtn.textContent = '📋 Copy Pairing URI';
    container.replaceChildren();

    new QRCode(container, {
        text: uri,
        width: 228,
        height: 228,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });

    if (deepLinksWrap && deepLinksRow) {
        deepLinksRow.replaceChildren();
        const encodedUri = encodeURIComponent(uri);
        const mobileWallets = [
            { label: '🦊 MetaMask', href: `https://metamask.app.link/wc?uri=${encodedUri}` },
            { label: '🌈 Rainbow', href: `https://rnbwapp.com/wc?uri=${encodedUri}` },
            { label: '🛡️ Trust', href: `https://link.trustwallet.com/wc?uri=${encodedUri}` },
            { label: '🔵 Coinbase', href: `https://go.cb-w.com/wc?uri=${encodedUri}` }
        ];
        mobileWallets.forEach((w) => {
            const a = document.createElement('a');
            a.className = 'wc-deep-link-btn';
            a.href = w.href;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = w.label;
            deepLinksRow.appendChild(a);
        });
        deepLinksWrap.classList.remove('hidden');
    }

    modal.style.display = 'flex';
}

async function doSignMessage(provider, userAddress, btn) {
    if (btn) btn.textContent = '✍️ Waiting for signature…';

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
        detailsSpan.textContent = `Signed by: ${shortenAddress(userAddress)} on ${new Date(timestamp).toLocaleString()}`;
    }

    if (btn) {
        btn.textContent = '✅ Proof Added — Click to Re-sign';
        btn.disabled = false;
    }

    addChatMessage('assistant', '✓ Ownership proof signed! Both the preview and high-res download QR code now embed your verifiable proof.');
    await generatePreview();
}

function generateQRCodeUrl() {
    if (!state.nftData) return '';
    if (state.nftData.isCustomImage) return state.nftData.customQrUrl || '';

    const basePath = window.location.pathname.replace(/[^/]*$/, '');
    const baseUrl = `${window.location.origin}${basePath}verify.html`;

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
        uploadBtn.textContent = '⏳ Uploading…';
        uploadBtn.disabled = true;
        ipfsResult?.classList.add('hidden');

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
            uploadBtn.textContent = '📤 IPFS (Pinata)';
            uploadBtn.disabled = false;
        }, 3000);
    } catch (error) {
        console.error('IPFS upload error:', error);
        showError('Failed to upload to IPFS: ' + error.message);
        uploadBtn.textContent = '📤 IPFS (Pinata)';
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
        setTimeout(() => { copyBtn.textContent = originalText; }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        showError('Failed to copy link.');
    });
}
