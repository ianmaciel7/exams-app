---
name: ai-native-sdlc
description: Ian segue o "AI-native SDLC playbook" oficial da Anthropic; etapa atual = Product Intent (intent.md), com aprovação explícita por etapa
metadata:
  type: project
  modified: 2026-12-01T00:08:29.451Z
---

Fonte oficial: https://claude.com/resources/articles/the-ai-native-sdlc-playbook (Anthropic). Stage 1 "Plan" produz `intent.md` (problema, resultado proposto, usuários/sistemas afetados, restrições, perguntas em aberto); o playbook sugere pasta `intent/` no repo. Ele não usa o termo "Product Intent" nem fala de Open Artifact; esses são adaptações do Ian.

Etapa Intent concluída em 2026-12-01: intent/intent.md na dev (PR 27). Próxima etapa: Design, só quando o Ian mandar.

**Why:** o Ian quer processo rastreável e não quer decisões de produto sem aprovação.
**How to apply:** não avance de etapa (brand, design, implementação) sem aprovação explícita; separe sempre o que é oficial do que é adaptação.

Em 2026-12-01 o Ian pediu para seguir EXCLUSIVAMENTE o playbook e as orientações oficiais do Claude Design, sem etapas, documentos ou metodologias extras. Isso entra em conflito com as adaptações anteriores (Open Artifact, etapas separadas de Brand/DS/Motion): confirme com ele antes de usá-las.

Atualização 2026-12-01: o Claude Design standalone será desativado em 14/12/2026 (artigo oficial de migração: https://support.claude.com/en/articles/17440474). Design System e protótipos devem ser feitos com os Artifacts integrados ao Claude (tipos Design, Design System etc.). O resto do playbook continua valendo; só a ferramenta de design muda. Nada de implementação com Claude Code antes de o Ian aprovar o protótipo.

Idioma dos artefatos do SDLC (intent, spec etc.): INGLÊS (pedido do Ian em 2026-12-01). Conversa no chat continua em português.
