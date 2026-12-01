# Exportação de conversas do agy

Quando o usuário pedir para exportar uma conversa do Antigravity CLI (`agy`), usar o utilitário `agy-export`, pois o `agy` não oferece um comando nativo confiável de `export`/`dump`.

Para exportar uma conversa específica em Markdown no PowerShell:

```powershell
npx agy-export <conversation-id> `
  --format md `
  --mode full `
  --output .\\agy-conversation-<conversation-id-prefix>.md `
  --redact `
  --redact-paths `
  --force
```

Opções úteis:
- `--format md` para Markdown; também há `json` e `jsonl`.
- `--mode full` preserva mensagens, ferramentas e diffs; usar `compact` para um contexto menor.
- `--redact` remove credenciais detectáveis.
- `--redact-paths` substitui caminhos locais.
- `--all` ajuda quando a conversa pertence a outro workspace.
- Se a extração falhar, verificar se o daemon/local Antigravity está disponível.

Exemplo registrado: conversa `58cb153a-e520-42bb-9042-df90d5cddcc3` pode ser salva como `agy-conversation-58cb153a.md`.