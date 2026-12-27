# NFT Frame Studio — MCP Server

NFT Frame Studio ships with both a static browser web app (`index.html`, `app.js`, `verify.html`) and a Model Context Protocol (MCP) server (`mcp-server.js`) that lets AI assistants inspect wallets, extract artwork color palettes, and render print-ready framed NFTs.

## Quick Setup

```bash
npm install
```

### Option 1: Local `stdio` Mode (Claude Desktop, Cursor, VS Code, Antigravity)

Point your MCP client configuration to your local path to `mcp-server.js`:

```json
{
  "mcpServers": {
    "nft-frame-studio": {
      "command": "node",
      "args": ["/absolute/path/to/nft_frame_generator/mcp-server.js"],
      "env": {
        "MCP_OUTPUT_DIR": "/absolute/path/to/output-frames"
      }
    }
  }
}
```

### Option 2: HTTP JSON-RPC Mode (Remote / Container / Web Integration)

```bash
npm run start:http
# or: PORT=3001 MCP_CORS_ORIGIN=https://your-domain.example node mcp-server.js --http
```

* `GET /health` — Server status, tools, and prompts list
* `POST /mcp` — JSON-RPC 2.0 endpoint (`initialize`, `tools/list`, `tools/call`, `prompts/list`, `prompts/get`)

---

## Supported Networks & Token Standards

* **Networks:** `ethereum`, `polygon`, `base`, `arbitrum`, `optimism` (with automatic multi-RPC fallback)
* **Standards:** ERC-721 (`tokenURI`), ERC-1155 (`uri` with `{id}` hex substitution), on-chain CryptoPunks (`CryptoPunksData`), `data:application/json` URIs, `ipfs://` (Pinata/NFT.Storage/ipfs.io/dweb.link fallback), and `ar://` Arweave URIs.

---

## Available MCP Tools (6)

1. **`fetch_nft_metadata`** — Fetches name, description, image URL, attributes, and token standard.
2. **`list_wallet_nfts`** — Lists ERC-721 and ERC-1155 NFTs held by a `walletAddress` on any of the 5 supported networks via public Blockscout v2 APIs (no API key required).
3. **`suggest_frame_styles`** — Samples the NFT artwork's dominant and accent color palette and returns 3 ready-to-use framing presets (`Gallery Harmony`, `Artwork Color-Match`, `High-Contrast Museum`).
4. **`generate_nft_frame`** — Renders a 150 or 300 DPI framed PNG with customizable `printWidth`, `printHeight`, `borderSize`, `frameMaterial` (including `match-mat`), `matColor` (any `#RRGGBB`), `qrPosition`, `qrSize`, `qrBorderColor` (any `#RRGGBB` or `match-mat`), `qrBorderWidth`, and `dpi`.
   * If `outputPath` is provided, saves safely to a `.png` file restricted inside `MCP_OUTPUT_DIR` (defaults to `process.cwd()`).
   * If `outputPath` is omitted, returns a native MCP `image` content block (`image/png`).
5. **`list_popular_nfts`** — Lists verified popular collection contract addresses for quick testing.
6. **`validate_nft_contract`** — Checks ERC-721, ERC-1155, or CryptoPunks contract support.

## Available MCP Prompts (2)

* **`style_nft_frame`** — Guided workflow: extract artwork colors via `suggest_frame_styles` → propose 3 looks → render via `generate_nft_frame`.
* **`wallet_gallery_wall`** — Guided workflow: browse a wallet via `list_wallet_nfts` → curate a cohesive multi-frame print set.

---

## Testing

```bash
npm test
```

## License

MIT
