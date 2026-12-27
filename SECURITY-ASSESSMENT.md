# Security Assessment - NFT Frame Studio

## Resolved Risks

### 1. CRITICAL: Hardcoded API Tokens in Client-Side Code
- **Issue**: A Hugging Face token (`getDefaultToken()`) and a Web3.Storage JWT Bearer token (`uploadToIPFS()`) were committed to `app.js`.
- **Fix**: Removed all hardcoded secrets from client code. AI providers and Pinata IPFS uploads now require user-supplied tokens stored locally in the browser (or local Ollama). **Action required by repo owner**: revoke the previously committed Hugging Face and Web3.Storage tokens.

### 2. CRITICAL: Reflected & DOM XSS via `innerHTML`
- **Issue**: `verify.html` interpolated URL parameters and JSON proof fields into `innerHTML`, and `app.js` interpolated untrusted NFT metadata into `innerHTML` in wallet browsing and pricing.
- **Fix**: Replaced all dynamic `innerHTML` usage in `verify.html` and `app.js` with safe DOM creation (`document.createElement` + `textContent`) and strict URL/address validation.

### 3. CRITICAL: Spoofable Ownership Proof Verification
- **Issue**: `verify.html` checked only that `signature` matched `message` for `address` without confirming `message` referenced the NFT or checking on-chain ownership.
- **Fix**: Signatures now use a deterministic canonical message binding network, contract address, token ID, and timestamp; `verify.html` reconstructs/validates the message binding and performs live on-chain `ownerOf` / `balanceOf` verification across multiple RPC endpoints.

### 4. HIGH: MCP Server Path Traversal & Stdio Corruption
- **Issue**: `mcp-server.js` wrote directly to arbitrary `outputPath` values and logged to `stdout` (`console.log`), corrupting the MCP stdio JSON-RPC stream.
- **Fix**: Restricted `outputPath` to `.png` files inside `MCP_OUTPUT_DIR` (defaults to `process.cwd()`) and routed all server logs to `stderr`.

### 5. MEDIUM: Missing Content Security Policy (CSP) & `noopener`
- **Issue**: `index.html` and `verify.html` had no CSP meta tag and external `target="_blank"` links lacked `rel="noopener noreferrer"`.
- **Fix**: Added CSP meta tags to both `index.html` and `verify.html`, removed inline `onclick` modal handlers, and added `rel="noopener noreferrer"` to all external links.

### 6. LOW: Client-Side API Keys in `localStorage`
- **Issue**: Optional user-supplied AI/Pinata keys stored in `localStorage` remain accessible to same-origin scripts/DevTools.
- **Mitigation**: Kept prominent user warning to use restricted, low-limit keys only or local Ollama; eliminated XSS vectors and added CSP.

## User Recommendations

- Revoke any previously committed tokens on Hugging Face / Web3.Storage.
- Use restricted, low-limit API keys when configuring browser-side AI or Pinata IPFS uploads, or use local Ollama.
- Clear browser storage to remove saved keys at any time.
