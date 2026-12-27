# Security Improvements Summary

## Deployed Fixes

1. **Removed Hardcoded Secrets (`app.js`)**
   - Deleted hardcoded Hugging Face token and deprecated Web3.Storage JWT.
   - AI providers and Pinata IPFS uploads now use user-supplied credentials only (with offline Quick Style Presets available without any key).
2. **Eliminated XSS Vectors (`verify.html`, `app.js`)**
   - Replaced all untrusted `innerHTML` rendering in `verify.html`, wallet NFT cards, chat messages, and pricing cards with `document.createElement` / `textContent`.
   - Added strict format validation for addresses, token IDs, and media/explorer URLs.
3. **Hardened Ownership Verification (`verify.html`, `app.js`)**
   - Switched QR proofs to a compact canonical v1 format binding `network`, `contract`, `tokenId`, and `timestamp` (retaining strict legacy proof verification).
   - Added live on-chain `ownerOf` (ERC-721) and `balanceOf` (ERC-1155) verification with multi-RPC fallback.
   - Ensured high-res downloads include the ownership proof QR code and cleared stale proofs when loading a new NFT.
4. **Content Security Policy & Link Hygiene (`index.html`, `verify.html`)**
   - Added CSP `<meta>` tags to both `index.html` and `verify.html`.
   - Removed inline `onclick` modal handlers and added `rel="noopener noreferrer"` on all external links.
5. **MCP Server Hardening (`mcp-server.js`)**
   - Sandboxed `outputPath` writes to `.png` files inside `MCP_OUTPUT_DIR` (or `cwd`).
   - Switched all server logs to `console.error` so stdio JSON-RPC is never corrupted.
   - Returned native MCP `image` content blocks when `outputPath` is omitted.
