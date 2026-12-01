---
name: repo-state
description: Current state of the exams-app repo on dev (documents-only with 5 native Open Artifact folders, no app code/stack yet) plus historical initial-commit note
metadata:
  type: project
  modified: 2026-12-01T19:36:56Z
---

Current state on `dev`: `ianmaciel7/exams-app` is a **documents-only** repository with no application source code or decided tech stack yet. It contains:

- 5 native Open Artifact folders (single versioned source of truth):
  - `artifacts/intent/` (Docs — approved Stage 1 Intent)
  - `artifacts/spec/` (Docs — approved Stage 2 Spec)
  - `artifacts/brand-exploration/research-strategy/` (Docs — Stage 2 Brand Exploration, Block A, approved 2026-12-01 at `7c8cffdd`; enriched with Issues #66 transferable animated identity criteria and #68 owner-provided 18-swatch Grok-inspired color foundation)
  - `artifacts/brand-exploration/visual-benchmark/` (Design — Stage 2 Brand Exploration, Block A, approved 2026-12-01 at `7c8cffdd`: 14 artboards across 4 pages, 11 MIT-licensed specimens via native `/_blob/<id>`, updated with Issue #64 prioritized professional Grok Bot motion sources)
  - `artifacts/brand-exploration/creative-directions/` (Design — Stage 2 Brand Exploration, Block B, awaiting owner approval: 4 pages, 12 artboards including `Color-Foundation.dc.html` with the Issue #68 owner-provided 18-swatch Grok-inspired color foundation across *Folio & Ink*, *Lattice*, *Meridian*, *Aperture*)
- Root agent instructions: `AGENTS.md` and `CLAUDE.md` (which imports `@AGENTS.md`).
- Project memory mirror: `.serena/memories/`.
- Reference index: `docs/references/exams/mapa-renomeacao.csv` (local reference PDFs under `docs/references/exams/` are gitignored via `docs/references/.gitignore`).

Open Artifact is installed locally on the owner's Windows workstation (local runtime/daemon).

**Historical (2026-12-01, initial state):** When first created, `ianmaciel7/exams-app` had only an empty "Initial commit" (no files) on `main`, `dev`, and `stag`, with no Open Artifact config in the repo. That state has been superseded by the documents-only repository structure above.

**Why:** stack, data model, and Stage 3 (Build) remain undecided until Stage 2 (Design) prototyping is approved.
**How to apply:** do not propose or scaffold application code during Stage 2; check `dev` and `AGENTS.md` before assuming the repo state. See [[ai-native-sdlc]].
