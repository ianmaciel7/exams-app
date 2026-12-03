---
name: repo-state
description: Single source of truth for the current exams-app repository inventory on dev (8 native Open Artifact folders, prototype data/assets, static pages, and memories)
metadata:
  type: project
  modified: 2026-12-02T23:10:00Z
---

Current state on `dev`: `ianmaciel7/exams-app` is in **Stage 2 (Design) prototyping** — no production application backend or tech stack yet (Stage 3 Build remains blocked).

## Native Open Artifact folders (8)

1. `artifacts/intent/` — **Intent** (`docs`, Stage 1 Intent, approved; single tab: `Intent`; the former `Spec (historical)` tab was removed because `artifacts/spec/` is the Spec).
2. `artifacts/spec/` — **Spec** (`docs`, Stage 2 Spec, approved; tab: `Spec`).
3. `artifacts/brand-exploration/research-strategy/` — **Research & Strategy** (`docs`, Brand Exploration Block A, approved at `7c8cffdd`; tabs: `Research & Benchmark`, `Brand Strategy & Decision Criteria`, including Issue #66 animated criteria and Issue #68 18-swatch Grok-inspired color foundation).
4. `artifacts/brand-exploration/visual-benchmark/` — **Visual Benchmark** (`design`, Brand Exploration Block A, approved at `7c8cffdd`: 4 pages, 14 artboards, 11 MIT-licensed specimens via `/_blob/<id>`, Issue #64 Grok Bot motion evidence).
5. `artifacts/brand-exploration/creative-directions/` — **Creative Directions** (`design`, Brand Exploration Block B: 4 pages, 12 artboards including `Color-Foundation.dc.html` across *Folio & Ink*, *Lattice*, *Meridian*, *Aperture*).
6. `artifacts/design-system/` — **Design System** (`design-system`, under `project/`: `design-system.json`, `tokens.json` with `ex-info`/`Mono`/`900px`, `Inter` + `JetBrains Mono` local fonts, `README.md` with Iconography & PT-BR Content Guidelines, `motion.md`, `patterns.md`, `components/bundle.js`, `components/index.d.ts`, **16 reusable product components** (incl. `AppShell`, `Sidebar`, `ExamMark`) + **6 interactive Motion demos**).
7. `artifacts/prototype/canvas/` — **Interactive Prototype** (`design`, `Main.dc.html`, `DesktopStart.dc.html`, `Phone.dc.html` consuming `./ds/exams-app/tokens.css`, `900px` breakpoint, `aria-live="polite"`, no character, `exams.blob.json`). Note: `character.js` and `ds/exams-app/` are kept self-contained inside portable artifact folders.
8. Retired 2026-12-03: `artifacts/motion/` (Motion System film, built around the Grok Bot-style character) moved to `docs/references/design/grok-bot-character/motion-film/`. Motion lives in `artifacts/design-system/project/motion.md`.

## Other tracked folders and files

- `artifacts/prototype/data/` & `artifacts/prototype/img/` — official exam data (`dataprev-2026.js`, `ppsa-2025.js`) and question images.
- `docs/portal/brand-exploration/` — static comparison HTML and PNG captures for Brand Exploration review.
- `scripts/` & `docs/portal/` — Open Artifact Playground build scripts (`build-native-playground.cjs`, `playground-catalog.mjs`, `prepare-playground-editors.cjs`, `open-artifact-pin.json`) and HTML portal templates for GitHub Pages (`/playground/`).
- `AGENTS.md` and `CLAUDE.md` (`@AGENTS.md`) — shared agent instructions.
- `.serena/memories/` — project memory mirror.
- `docs/references/exams/mapa-renomeacao.csv` — reference PDF index (actual PDFs under `docs/references/exams/` are gitignored).

**Why:** keep a single inventory so other memories do not drift out of sync.
**How to apply:** update this file whenever artifacts or top-level folders change; see [[ai-native-sdlc]] for stage gates.

## Consistency audit decisions (Ian, 2026-12-02)
- Refazer keeps the last confirmed result in progress/navigator/statistics until the new attempt is confirmed; it clears the selection and eliminations.
- Theme follows the system preference on first visit, then persists the user's choice.
- No community statistic in Estatísticas (field removed, no placeholder).
- Keyboard shortcuts (A–E, Enter, arrows, Escape/focus in the navigator) and right-click elimination are in scope for the prototype (implemented in the prototype thread).
- Inventory note: `manifest.json` lists the product components plus 6 Motion pages (character demos archived 2026-12-03). Open items for a later round: D01–D09, M03/M05/M06/M08/M09 need real execution.

- `docs/references/design/grok-bot-character/` — archived Grok Bot-style dot character (reference only; see grok-bot-character-reference memory).
