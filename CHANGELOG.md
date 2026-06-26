# Changelog

## 0.1.0

- Initial release. Governs Claude Code via hooks (`PreToolUse`, `PostToolUse`, `Stop`):
  blocks destructive commands, secret exfiltration, and prompt-injected tool results
  locally and offline; mints a signed Coding Session Seal.
- Registers AxioRank's remote MCP server (`.mcp.json`), a model-invoked `coding-guard`
  skill, and the `/axiorank:verify-seal` and `/axiorank:governance` slash commands.
- Ships as its own one-plugin marketplace (`.claude-plugin/marketplace.json`).
- Bundles `@axiorank/coding-guard@0.1.2` at `bin/guard.mjs` (self-contained, runs on node).
