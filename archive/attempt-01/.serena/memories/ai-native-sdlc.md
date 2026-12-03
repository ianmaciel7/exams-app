---
name: ai-native-sdlc
description: Ian follows Anthropic's AI-native SDLC playbook; currently in Stage 2 (Design) prototyping (Design System & Interactive Prototype active on dev; Stage 3 Build blocked pending explicit approval)
metadata:
  type: project
  modified: 2026-12-02T23:10:00Z
---

Official source: https://claude.com/resources/articles/the-ai-native-sdlc-playbook (Anthropic). Stage 1 "Plan" produces an intent document (problem, proposed outcome, affected users/systems, constraints, open questions). Terms like "Product Intent" and Open Artifact sub-stages are project adaptations, not official playbook terminology.

## Current stage on `dev`

- **Stage 1 (Plan) — Intent** (`artifacts/intent/`): approved.
- **Stage 2 (Design) — Spec** (`artifacts/spec/`): approved.
- **Stage 2 (Design) — Brand Exploration**:
  - Block A (`research-strategy/`, `visual-benchmark/`): approved by Ian on 2026-12-01 (commit `7c8cffdd`).
  - Block B (`creative-directions/`): 4 pages, **12 artboards** (including `Color-Foundation.dc.html` across *Folio & Ink*, *Lattice*, *Meridian*, *Aperture*).
- **Stage 2 (Design) — Design System (with Motion section) & Interactive Prototype** (active iteration on `dev`, PRs `#93`–`#113`, pending Ian's final visual approval):
  - `artifacts/design-system/` (16 reusable product components + 6 interactive Motion demos (the character demos AnimatedBrand/ShapeMorph/AnimatedCharacter were archived 2026-12-03), local Inter/JetBrains Mono, `patterns.md`, `motion.md`, WCAG 2.2 AA rules)
  - `artifacts/prototype/canvas/` was reset to a blank canvas on 2026-12-03; see [[prototype-restart]]. Prior implementation details are historical.
  - Motion is a section of the Design System (`motion.md`); the old film is archived in `docs/references/design/grok-bot-character/motion-film/`
  - Icon motion (per-icon, interaction-triggered only, transform/opacity, DS tokens, no idle loops) visually approved by Ian on 2026-12-03 (PR #142, merge `10fb8fab`); animated icon libraries kept as reference notes in `docs/references/design/animated-icons/`
- **Blocked:** **Stage 3 (Build)** — production app code, backend, database, auth, and infra — must not start without Ian's explicit approval after Design Review.

**Why:** Ian wants a traceable process and explicit gates before moving from Design prototyping into Stage 3 Build.
**How to apply:** do not advance to Stage 3 Build without explicit approval; distinguish official playbook steps from project adaptations. See [[repo-state]] for the full artifact inventory.

Update 2026-12-01: standalone Claude Design shuts down on 2026-12-14 (https://support.claude.com/en/articles/17440474). Design System and prototypes use Open Artifact / Claude-integrated Artifacts.

Language of SDLC artifacts and memories: ENGLISH (chat stays in Portuguese).
