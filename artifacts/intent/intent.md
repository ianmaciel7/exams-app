# Intent

Author: Ian · 2026-12-01

Exams App, first-release prototype. Version: v0.1.0. Status: approved by Ian on 2026-12-01. Stage: Stage 1 (Plan) of Anthropic's AI-native SDLC playbook. Editable source: the "Intent" doc in Claude; this file is its export at `artifacts/intent/intent.md` in the repository.

## Problem

Studying for public-service exams (concursos) involves disconnected activities: gathering official documents, looking up questions, checking answer keys, tracking results, understanding mistakes and deciding what to study again. They are scattered across PDFs, exam board websites, question platforms, note-taking tools and AI.

Nothing links the questions answered wrong, the missing knowledge, the notes, the reference materials and future reviews. As a result, the experience of each exam (such as PPSA 2025 and DATAPREV 2026) does not carry over to the next one.

Previous attempts to build the product stalled for three reasons: scope that grew too early, rework, and difficulty settling on a satisfying visual identity and user experience.

## Proposed outcome

**Vision (kept, outside this release):** a personal knowledge base where every exam taken adds to accumulated knowledge, without losing history or context.

**This release:** an interactive prototype that validates visual identity, Design System, Motion, layout, responsiveness and basic navigation, using real questions. The flow is minimal:

1. Open the app.
2. See the available exams in the sidebar.
3. Select DATAPREV 2026 or PPSA 2025.
4. View the exam's real questions, with their statements, answer options and visual elements.
5. Navigate between questions.

**Approval criteria.** The prototype is approved when Ian:

- can see and select DATAPREV 2026 and PPSA 2025 in the sidebar;
- can read and navigate the questions of both exams;
- finds statements, answer options, images and tables faithful to the original exam content;
- has an adequate experience on desktop and mobile;
- finds the visual identity, Design System, layout and animations consistent, and approves them;
- can go through the whole flow in the interactive prototype.

## Affected users and systems

**User:** Ian, for personal use. Opening the product to other exam candidates is a future possibility, not a priority.

**Reference content:** only the official documents of the two exams.

|  | DATAPREV 2026 | PPSA 2025 (Pré-Sal Petróleo) |
| --- | --- | --- |
| Position | Analista de Tecnologia da Informação (IT Analyst) | Analista de Tecnologia da Informação (IT Analyst) |
| Specialty | Desenvolvimento de Software (Software Development) | Desenvolvimento de Sistemas (Systems Development), code 303 |
| Exam board | FGV | IDCAP |
| Objective test | Booklet Type 1, 70 questions, options A to E | 60 questions, options A to D |
| Exam date | 2026-10-11 | 2025-06-29 |
| File | dataprev-2026-desenvolvimento-de-software-tipo-1.pdf | ppsa-2025-prova-matriz-desenvolvimento-de-sistemas.pdf |

**Systems:** none yet. The ianmaciel7/exams-app repository is empty.

## Constraints

- **Scope limited to the flow above.** Out of this release: filters, search, answering questions, answer checking, mock exams, timer, reports and notes. Also out: knowledge graphs, flashcards, spaced repetition, advanced PDF reading and AI.
- **A prototype, not a production product.** No authentication, authorization, user management, database, backend, payments or production infrastructure.
- **Architecture and implementation** are decided only after the prototype is approved. Nothing is implemented with Claude Code before that.
- **Process:** follow Anthropic's AI-native SDLC playbook, with no extra stages, documents or methodologies. Each stage moves forward only with Ian's explicit approval, and the Design stage starts only after this intent is approved.
- **Design tool:** since standalone Claude Design shuts down on 2026-12-14, the Design System and prototypes are made with the Artifacts built into Claude, per the current official documentation.
- **Traceability:** this document is the editable source. Once approved, it is exported once to artifacts/intent/intent.md, versioned in git.

## Open questions

- How does exam content move from the PDF into the prototype while keeping statements, images and tables faithful to the original? To be answered in the Design stage.
- In the playbook, Brand Guidelines, Design System, Motion, screens and clickable prototype all belong to a single Design stage, but Ian wants to approve each one. How should that stage be split into approval points? Also to be answered in the Design stage.
