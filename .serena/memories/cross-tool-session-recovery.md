---
name: cross-tool-session-recovery
description: "Where Claude, Codex, and Gemini store transcripts, indexes, caches, and memories"
metadata:
  node_type: memory
  type: project
---

# Cross-tool session recovery

Locations and recovery procedures across Claude, OpenAI Codex, and Google Gemini:

## Claude (Claude Code CLI, Desktop & Cloud)
- **CLI Transcripts**:
  - `~/.claude/projects/<project-slug>/<session-id>.jsonl` — Full per-session logs (prompts, tool calls, thinking, outputs).
  - `~/.claude/history.jsonl` — Global command history.
- **Desktop App state & cache (LevelDB/IndexedDB)**:
  - `%LOCALAPPDATA%\Claude-Data\claude_pzs8sxrjxfjjc\claude-code-sessions\`
  - `%LOCALAPPDATA%\Claude-Data\...\Local Storage\leveldb\`
  - `%LOCALAPPDATA%\Claude-Data\...\IndexedDB\`
- **Project auto-memory**:
  - `~/.claude/projects/<project-slug>/memory/MEMORY.md` and related topic markdown files.
- **Cloud branches & PRs**:
  - Cloud sessions push branches: `origin/claude/project-thread-*`.
  - Check PRs and comments via GitHub CLI: `gh pr list --state all`, `gh pr view <num> --comments`.
- **PowerShell search for channel and message IDs**:
  ```powershell
  Get-ChildItem -Path "$env:USERPROFILE\.claude\projects" -Filter "*.jsonl" -Recurse | Select-String -Pattern "cmsg_"
  Get-ChildItem -Path "$env:LOCALAPPDATA\Claude-Data" -Recurse -File | Select-String -Pattern "chan_"
  ```

## OpenAI Codex (CLI & App)
- **Session transcripts**:
  - `~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl` — Timestamped per-session rollout logs.
  - `~/.codex/archived_sessions/` — Compressed / archived past sessions.
- **Session index**:
  - `~/.codex/session_index.jsonl` — Index with `{ id, thread_name, updated_at }` for fast lookups.
- **History & SQLite state**:
  - `~/.codex/history.jsonl` — Command history.
  - `~/.codex/state_5.sqlite` — Application state database.
  - `~/.codex/thread_history_1.sqlite` — Thread interaction and message database.
- **Isolated worktrees**:
  - `~/.codex/worktrees/` — Working copies for parallel or isolated tasks.

## Google Gemini (Antigravity & Gemini CLI)
- **Conversation transcripts**:
  - Compact: `~/.gemini/antigravity/brain/<conversation-id>/.system_generated/logs/transcript.jsonl`
  - Full: `~/.gemini/antigravity/brain/<conversation-id>/.system_generated/logs/transcript_full.jsonl`
- **Project memories via Serena MCP**:
  - `.serena/memories/*.md` (e.g. `archives-reuse-map.md`, `cross-tool-session-recovery.md`).
