---
name: open-artifact-naming-standard
description: Single consistent naming convention for all Open Artifact titles and folders in exams-app
metadata:
  type: project
---

All artifacts in `exams-app` must follow one consistent naming standard (aligned with Anthropic's AI-Native SDLC Playbook terminology and Open Artifact's workspace badge):

- **Artifact titles (UI / dashboard):** Short English **Title Case** (1–3 words), **no redundant project prefix** (`Exams App`), **no kebab-case**, and **no bare type-only title** for Motion (e.g., `Motion System`, not `Motion`).
  - `Intent` (`artifacts/intent/`)
  - `Spec` (`artifacts/spec/`)
  - `Research & Strategy` (`artifacts/brand-exploration/research-strategy/`)
  - `Visual Benchmark` (`artifacts/brand-exploration/visual-benchmark/`)
  - `Creative Directions` (`artifacts/brand-exploration/creative-directions/`)
  - `Design System` (`artifacts/design-system/`)
  - `Interactive Prototype` (`artifacts/prototype/canvas/`)
  - `Motion System` (`artifacts/motion/`)
- **Folders on disk:** lowercase `kebab-case` under `artifacts/`.
- **Why (Ian, 2026-12-01):** Mixing kebab-case (`design-system`), prefixed names (`Exams App Motion`), and plain Title Case (`Intent`, `Spec`) made the Open Artifact workspace inconsistent.
