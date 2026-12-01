---
name: product-intent-interview
description: Ian's answers in the Exams App Product Intent interview (2026-12-01); intent/intent.md later superseded by native Open Artifact Docs, now at Stage 2 Brand Exploration Block A
metadata:
  type: project
  modified: 2026-12-01T18:46:42Z
---

**Current status annotation:** The interview answers below remain the foundational product context, so these questions do not need to be asked again. However, the early `intent/intent.md` file (PR #27) referenced in item 6 was **superseded** by the approved native Open Artifact Docs in `artifacts/intent/` (Stage 1 Intent) and `artifacts/spec/` (Stage 2 Spec). The project is now in **Stage 2 (Design) -> Brand Exploration -> Block A: Research, Benchmark & Brand Strategy** (`artifacts/brand-exploration/research-strategy/` and `artifacts/brand-exploration/visual-benchmark/`), awaiting explicit owner approval before Creative Directions. See [[ai-native-sdlc]].

Answers from the Product Intent interview (Ian's words, summarized):

1. Problem: studying for public-service exams (concursos) involves disconnected activities (gathering official documents, looking up questions, checking answer keys, tracking results, understanding mistakes, deciding what to restudy) scattered across PDFs, exam-board sites, question platforms, note apps and AI. There is no link between wrong questions, missing knowledge, notes, materials and future reviews. Examples: PPSA 2025 and DATAPREV 2026. He does not want just to solve questions nor just to store documents: he wants each exam to help build knowledge progressively without losing history and context. There have already been several earlier attempts to build the product.

2. Earlier attempts failed due to: premature scope growth, rework, difficulty consolidating a satisfying visual identity and UX. Now: incremental, well-defined initial scope, each stage validated and approved before the next. Stages Ian wants (in order): Intent → Requirements and Design Spec → Brand Guidelines → Design System → Motion → Screens and Whole Flow (basic layout, sidebar with exams, viewing, navigation and question solving, loading/error/empty states) → Clickable Prototype → Design Review. Real validation cases: DATAPREV 2026 and PPSA 2025. Out of v1 (future releases): knowledge graphs, flashcards, spaced repetition, advanced PDF reading, AI. Keeps the full vision, but visual/structural/functional foundation first.

3. Audience: Ian's personal use. Opening to other exam candidates is a future possibility, not a priority. Current scope = PROTOTYPING only, not a production product: no authentication, authorization, users, database, backend, payments or infra. Goal: validate visual identity, Design System, Motion, layout, navigation and question-solving experience in an interactive prototype with DATAPREV 2026 and PPSA 2025. Architecture/implementation only after the prototype is approved.

4. Needs / first prototype flow (minimum): open app → see exams in the sidebar → choose DATAPREV 2026 or PPSA 2025 → see real questions (statement, alternatives, visual elements) → navigate between questions. Focus: Brand Guidelines, Design System, Motion, layout, responsiveness, basic navigation. OUT: filters, search, solving questions, grading, mock exams, timer, reports, notes. (This replaces the earlier mention of "question solving" in Screens and Whole Flow.)

5. Prototype approval criteria: see and select DATAPREV 2026 and PPSA 2025 in the sidebar; read and navigate the questions of both; statements, alternatives, images and tables faithful to the original exam; works well on desktop and mobile; visual identity, Design System, layout and animations consistent and approved by Ian; walk the whole flow in the interactive prototype.
Historical rule note (2026-12-01): follow the AI-native SDLC playbook and official Claude Design guidance without introducing unapproved stages, documents, or features. Initially produced `intent.md` in `intent/` (later migrated to native Open Artifact Docs per `AGENTS.md`).

6. Reference exams: DATAPREV 2026 IT Analyst, Software Development, FGV, Type 1, 70 questions (A–E), 2026-10-11; PPSA 2025 IT Analyst, Systems Development, code 303, IDCAP, 60 questions (A–D), 2025-06-29. Official documents only. Historical note: originally authored in Claude Doc "Intent" (v0.1.0), approved on 2026-12-01, and exported to `intent/intent.md` (PR #27, merged into `dev`); subsequently superseded by the native Open Artifact Docs in `artifacts/intent/` and `artifacts/spec/`.
