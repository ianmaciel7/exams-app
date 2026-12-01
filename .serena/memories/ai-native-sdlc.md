---
name: ai-native-sdlc
description: Ian follows Anthropic's AI-native SDLC playbook; current stage = Stage 2 (Design) -> Brand Exploration -> Block B: Creative Directions (awaiting owner approval before Brand Guidelines / Design System / Stage 3 Build)
metadata:
  type: project
  modified: 2026-12-01T19:36:56Z
---

Official source: https://claude.com/resources/articles/the-ai-native-sdlc-playbook (Anthropic). Stage 1 "Plan" produces an intent document (problem, proposed outcome, affected users/systems, constraints, open questions). The official playbook does not use the term "Product Intent" nor mention Open Artifact; those are project adaptations.

Current stage on `dev`:
- **Stage 1 (Plan) — Intent**: approved (`artifacts/intent/`, native Open Artifact Docs).
- **Stage 2 (Design) — Spec**: approved (`artifacts/spec/`, native Open Artifact Docs).
- **Stage 2 (Design) — Brand Exploration -> Block A (Research, Benchmark & Brand Strategy)**: explicitly approved by Ian on 2026-12-01 (commit `7c8cffdd`):
  - `artifacts/brand-exploration/research-strategy/` (Docs)
  - `artifacts/brand-exploration/visual-benchmark/` (Design: 14 artboards across 4 pages, 11 MIT-licensed specimens via native `/_blob/<id>`)
- **Stage 2 (Design) — Brand Exploration -> Block B (Creative Directions)**: active review gate, **awaiting Ian's explicit approval before Brand Guidelines / Design System / Stage 3 Build**:
  - `artifacts/brand-exploration/creative-directions/` (native Open Artifact Design: 4 pages, 11 artboards exploring 4 original territories: *Folio & Ink*, *Lattice*, *Meridian*, *Aperture*)
- **Blocked**: Brand Guidelines, Design System, Motion, Screens, Interactive Prototype, and Stage 3 (Build) must not start without Ian's explicit approval.

**Why:** Ian wants a traceable process and no product or design decisions without explicit approval.
**How to apply:** do not advance a stage or sub-block without explicit approval; always separate official playbook steps from project adaptations.

Update 2026-12-01: standalone Claude Design will be shut down on 2026-12-14 (official migration article: https://support.claude.com/en/articles/17440474). Design System and prototypes must be built with Artifacts integrated into Claude (Design, Design System types, etc.). The rest of the playbook still applies; only the design tool changes. No implementation before Ian approves the prototype.

Language of SDLC artifacts (intent, spec, brand exploration, memories, etc.): ENGLISH (Ian's request, 2026-12-01). Chat conversation stays in Portuguese.

**Historical / Superseded notes (2026-12-01):**
- Stage 1 Intent was initially exported as Markdown to `intent/intent.md` on `dev` (PR #27). That file was superseded by the native Open Artifact Docs in `artifacts/intent/` (and `artifacts/spec/` for Stage 2 Spec).
- An early 2026-12-01 note recorded a conflict between following exclusively the official playbook/Claude Design guidance versus earlier project adaptations (Open Artifact, separate Brand/DS/Motion sub-stages). That conflict was resolved and formalized in root `AGENTS.md`: native Open Artifact folders on `dev` are the versioned source of truth, and Stage 2 proceeds through the approved project gates (currently at Brand Exploration -> Block B: Creative Directions).
