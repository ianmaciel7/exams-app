# Spec: Exams App first-release prototype

From: the Intent doc, v0.1.0 (exported at `intent/intent.md`). Author: Claude. Approver: Ian. Date: 2026-12-01. Status: approved by Ian on 2026-12-01. Stage 2 (Design) of Anthropic's AI-native SDLC playbook. Editable source: the separate "Spec" doc in Claude; this file is its export at `intent/spec.md`.

Skills applied: none. The playbook expects organization skills for brand, security, compliance and UX, and this project has none yet. See Areas of concern, item 2, for the skills that are available and applicable.

## Requirements

- R1. The app opens with no exam selected. The sidebar lists exactly two exams, DATAPREV 2026 and PPSA 2025, each with enough context (position, exam board) to tell them apart.
- R2. Selecting an exam shows its questions, and the sidebar shows which exam is selected.
- R3. A question shows its number, statement, all answer options with their letters, and every image, table or code block that belongs to it. Questions that share a base text show that text with each of them.
- R4. The user can move between the questions of the selected exam. Nothing else can be done with a question.
- R5. Every question of both official files is present, in the original order and numbering: 70 for DATAPREV 2026 (options A to E) and 60 for PPSA 2025 (options A to D).
- R6. Statements and options reproduce the official text word for word, including formatting that carries meaning. Images are the ones embedded in the official file, not redrawn. Tables and code keep their structure.
- R7. Every question is verified directly against the official documents before the prototype is approved.
- R8. Annulled questions are presented as in the original content. No correction or answer key information is shown anywhere. The PPSA file prints "(Correta: X)" under each question, and that is removed from the content.
- R9. The whole flow works on desktop and on a phone-width screen.
- R10. Visual identity, Design System, layout and animations are consistent across the prototype. Appearance, themes and accessibility are discussed while the Design System is written.
- R11. Nothing outside the intent's flow is added: no filters, search, answering, checking, mock exams, timer, reports, notes, memory of the last question, or states for features that do not exist in the prototype.

## Design

**One Stage 2 (Design), with separate internal approval points.** The playbook treats Design as one stage. At Ian's request this spec keeps one stage and adds internal approvals, each given explicitly before the next piece of work starts. This is an adaptation, not part of the playbook. In order:

1. This spec.
2. Brand Exploration (Research, Benchmark & Brand Strategy; Creative Directions; Visual Exploration & Context Validation; Brand Motion Exploration; Evaluation & Selection). Iterative across blocks, using the minimum necessary native Artifacts, presenting research and experimentation visually as well as in docs, recording concept evolution and discarded alternatives, investigating static and animated identity without mandating a character or animation, and verifying real Claude/Open Artifact compatibility.
3. Brand Guidelines.
4. Design System.
5. Motion.
6. Screens and the whole flow.
7. Interactive prototype, then Design Review against the intent's approval criteria.

**Tools.** Per the intent, standalone Claude Design shuts down on 2026-12-14, so the Design System and prototype are made with the Artifacts built into Claude: a Design System artifact for tokens and components, and Design artifacts for screens and the prototype.

**Structure of the experience.** Two regions: a sidebar with the two exams, and a reading area for one question at a time. On a phone the sidebar collapses into a navigation that does not cover the question while reading. Brand, type, color, themes, motion and the exact navigation controls are decided at their own approval points, not here.

**Content.** Content comes from the two official files named in the intent and is verified question by question (R7). The app itself does not read PDFs.

|  | DATAPREV 2026 | PPSA 2025 |
| --- | --- | --- |
| File | dataprev-2026-desenvolvimento-de-software-tipo-1.pdf | ppsa-2025-prova-matriz-desenvolvimento-de-sistemas.pdf |
| Questions | 70, options A to E | 60, options A to D |
| Content seen in the file | Shared base texts, photos, a chart, a cartoon, diagrams, a table, SQL and Java code | Shared base texts, photos, diagrams, an algorithm figure |

## How each constraint in the intent is met

| Constraint | Met by |
| --- | --- |
| Scope limited to the flow (no filters, search, answering, checking, mock exams, timer, reports, notes, graphs, flashcards, spaced repetition, advanced PDF reading, AI) | R1 to R4 and R11. Nothing beyond the flow is specified. |
| A prototype, not production (no authentication, users, database, backend, payments, infrastructure) | The prototype is made of Artifacts with static content. This spec defines no architecture, data model or infrastructure. |
| Architecture and implementation only after the prototype is approved; nothing implemented with Claude Code before | Stage 3 (Build) is not started. The prototype stays in Artifacts until Ian approves it. |
| Process follows the playbook, no extra stages, each stage moves only on Ian's explicit approval | One Stage 2. The internal approval points are an adaptation requested by Ian and are labeled as such. Each needs his explicit approval before the next starts. |
| Design tool: Artifacts built into Claude | Design stage section, Tools. |
| Traceability: the editable source is the document, exported once to git after approval | This doc is the source. On approval it is exported to `intent/spec.md`. |

## Open questions from the intent

- How does exam content move from the PDF into the prototype while staying faithful? Answered: content is taken from the official files and every question is verified directly against them (R5 to R8).
- How should the Design stage be split into approval points? Answered: one Stage 2 with separate internal approval points for Brand Exploration, Brand Guidelines, Design System, Motion, Screens and the Interactive Prototype (Design section).

## Areas of concern

1. **The PPSA file is a "prova matriz" that contains the answer key.** It is the only official file for that position in the project, and it prints "(Correta: X)" under each question. It must be removed from the content (R8). Its layout is also reflowed, so "faithful to the original" means faithful to this official file. If the printed booklet exists, adding it would let the fidelity check use it. Owner: Ian.
2. **No organization skills for brand, security, compliance or UX exist, so no policy conflict could be checked.** Skills available in this environment that apply to this work, to be loaded at the matching approval point and logged with their versions: design-systems, accessibility-audit, interaction-design, ux-writing and design-critique (design-skills plugin); design-system, accessibility-review and design-handoff (design plugin); frontend-design; artifact-design; and the pdf skill for checking content against the official files. These are general-purpose, not Ian's own policies. Not applicable: Figma, video, marketing-site, animation-library and analytics skills. Owner: Ian decides whether to adopt any of them as the project's standard.
3. **Annulled questions.** In DATAPREV's definitive answer key, question 58 of this booklet is annulled. It is shown as in the original (R8). Whether the PPSA exam has annulled questions was not checked and will be seen during verification. Owner: Claude, reported to Ian.
4. **Verification volume.** 130 questions with shared texts, images, tables and code, each checked against the official documents (R7). This is the largest effort in the stage and the main risk of a silent transcription error. Owner: Ian reviews the result.
5. **Image rights.** Some images in the official files carry third-party credits (a cartoon, stock photos). They are shown with the captions the exam prints, for personal prototype use. A rights review is needed before the product is opened to others. Owner: Ian.
6. **The playbook's mock-up path ends in Claude Code.** The playbook has the product owner mock the design up and then export it to Claude Code to build. Here the prototype stays in Artifacts and nothing goes to Claude Code until Ian approves it, which follows the intent's constraint. Owner: Ian.
7. **Design tool transition.** Standalone Claude Design shuts down on 2026-12-14. This spec relies only on the Artifact types available today. If they change before approval, this spec needs updating. Owner: Ian.
