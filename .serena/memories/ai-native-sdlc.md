---
name: ai-native-sdlc
description: Ian follows Anthropic's official "AI-native SDLC playbook"; current stage = Product Intent (intent.md), with explicit approval per stage
metadata:
  type: project
  modified: 2026-12-01T00:08:29.451Z
---

Official source: https://claude.com/resources/articles/the-ai-native-sdlc-playbook (Anthropic). Stage 1 "Plan" produces `intent.md` (problem, proposed outcome, affected users/systems, constraints, open questions); the playbook suggests an `intent/` folder in the repo. It does not use the term "Product Intent" nor mention Open Artifact; those are Ian's adaptations.

Intent stage completed on 2026-12-01: intent/intent.md on dev (PR 27). Next stage: Design, only when Ian says so.

**Why:** Ian wants a traceable process and no product decisions without approval.
**How to apply:** do not advance a stage (brand, design, implementation) without explicit approval; always separate what is official from what is an adaptation.

On 2026-12-01 Ian asked to follow EXCLUSIVELY the playbook and the official Claude Design guidance, with no extra stages, documents or methodologies. This conflicts with earlier adaptations (Open Artifact, separate Brand/DS/Motion stages): confirm with Ian before using them.

Update 2026-12-01: standalone Claude Design will be shut down on 2026-12-14 (official migration article: https://support.claude.com/en/articles/17440474). Design System and prototypes must be built with the Artifacts integrated into Claude (Design, Design System types, etc.). The rest of the playbook still applies; only the design tool changes. No implementation with Claude Code before Ian approves the prototype.

Language of SDLC artifacts (intent, spec, etc.): ENGLISH (Ian's request, 2026-12-01). Chat conversation stays in Portuguese.
