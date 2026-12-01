# Configuração Global no @agents-dev/cli e Antigravity

## Regras de Escopo Global (-g / --global)

No `@agents-dev/cli`, todos os comandos aceitam a flag `-g` (ou `--global`) para operar no diretório do usuário `~/.agents` (`C:\Users\ianma\.agents\`):

1. **Servidores MCP Globais**:
   - Adicionados em `~/.agents/agents.json` via:
     `npx @agents-dev/cli mcp add <nome> -g --transport stdio --command "<cmd>" --arg "<arg>"`
   - Segredos (tokens/API keys) são isolados com segurança em `~/.agents/local.json`.
   - Listar MCPs globais: `npx @agents-dev/cli mcp list -g`.
   - Remover MCP global: `npx @agents-dev/cli mcp remove <nome> -g`.

2. **Skills Globais**:
   - Armazenadas em `~/.agents/skills/<nome>/SKILL.md` ou `~/.gemini/config/skills/`.
   - Listar skills globais: `npx @agents-dev/cli skills list -g`.
   - Instalação via pacote: `npx skills add <owner/repo> -g --all`.
   - Propagação para ferramentas locais/globais: `npx @agents-dev/cli sync -g`.

3. **Plugins Globais**:
   - Importar bundle completo (skills + MCPs) globalmente: `npx @agents-dev/cli plugin import <dir> -g --prefix <nome>`.
   - Exportar configuração global como plugin: `npx @agents-dev/cli plugin export -g --out ./dist/meu-plugin`.

4. **Sincronização**:
   - `npx @agents-dev/cli sync -g` materializa bridges (`.agents_bridge`) para cada agente configurado (`~/.gemini/config/skills/`, `~/.claude/skills/`, etc.).
   - Requer `~/.agents/agents.json` ativo (criado via `agents init -g`).

5. **Serena MCP**:
   - Configurado globalmente em `~/.gemini/config/mcp_config.json`.
   - Suporta memórias compartilhadas cross-project utilizando o prefixo `global/` (ex: `write_memory` com `global/<nome>`).
