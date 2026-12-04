# .agents

Project-local standard for AGENTS.md + MCP + SKILLS.

No agent integrations are enabled in this project. The filesystem, fetch, and git
entries in `agents.json` are scaffold defaults, not verified active connections.
Existing agent-level MCP configurations are managed separately.

## Quick workflow
- `agents status` to inspect enabled integrations and MCP state.
- `agents mcp test --runtime` to validate configured servers before use.
- Review existing agent-level configuration before enabling integrations or running `agents sync`.
- `agents sync --check` for CI-safe drift detection.

## Source files (commit these)
- `agents.json`: selected integrations + MCP servers + workspace behavior
- `skills/*/SKILL.md`: project skills

## Root instruction file
- `../AGENTS.md`: canonical instruction document

## Local/private files (do not commit)
- `local.json`: machine-specific MCP overrides and secrets

## Generated files
- `generated/*`: renderer outputs used by `agents sync`
- `mcp_config.json`: Antigravity CLI workspace MCP config
- `generated/vscode.settings.state.json`: managed VS Code hide state

## Common materialized outputs
- `.codex/config.toml`
- `.gemini/settings.json`
- `.vscode/mcp.json`
- `.vscode/settings.json`
- `.cursor/mcp.json`
- `.agents/mcp_config.json`
- `opencode.json`
- `.windsurf/skills/`
- `~/.codeium/windsurf/mcp_config.json` (global)
