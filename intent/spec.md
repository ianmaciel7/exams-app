# Spec: Exams App first-release prototype

Author: Claude, from `intent/intent.md` (v0.1.0). Owner and approver: Ian. Date: 2026-12-01. Status: draft, awaiting Ian's review. Stage: Stage 2 (Design) of Anthropic's AI-native SDLC playbook. Written in a single session, as the playbook describes: requirements and design together.

## Source and method

- **Input:** `intent/intent.md` v0.1.0 (pull request #27 against `dev`, not yet merged when this spec was written). The intent file states it was approved by Ian on 2026-12-01.
- **Content sources:** only the official exam documents in the project's `References/exams/` folder, the two files named in the intent (see Content).
- **Playbook format note.** The playbook gives an example only for `intent.md`. For `spec.md` it prescribes the content, not a template: a requirements and design spec that an engineering team can plan against, constrained by the organization's skills, with areas of concern clearly flagged, and with the intent's open questions answered or carried forward. This file therefore mirrors the intent's style (header, then `##` sections) and adds the sections that prescription calls for. The exact section list is an adaptation, not an official template.
- **Skills applied:** this project has no brand, security, compliance or UX skills yet (Brand Guidelines is a later approval point). No policy skill constrained this spec. See Areas of concern, item 7.

## Scope

In this release, exactly the intent's flow, and nothing else:

1. Open the app.
2. See the exams in the sidebar.
3. Select DATAPREV 2026 or PPSA 2025.
4. View the exam's real questions (statements, answer options, visual elements).
5. Navigate between questions.

Out of this release (from the intent, unchanged): filters, search, answering questions, answer checking, mock exams, timer, reports, notes, knowledge graphs, flashcards, spaced repetition, advanced PDF reading, AI. Also out: authentication, authorization, user management, database, backend, payments, production infrastructure.

This spec does not start Stage 3 (Build). No Claude Code implementation happens before Ian approves the prototype.

## Requirements

Identifiers are stable so that later stages can trace to them.

### Functional

| ID | Requirement |
| --- | --- |
| FR-1 | The app opens directly to a usable state, with a sidebar listing the available exams. |
| FR-2 | The sidebar lists exactly two exams: DATAPREV 2026 and PPSA 2025. Each entry identifies the exam (name, year) and enough context to tell them apart (position and exam board). |
| FR-3 | Selecting an exam shows that exam's questions. The currently selected exam is visibly indicated in the sidebar. |
| FR-4 | A question is displayed with its number, its statement (including any base text it depends on), all its answer options with their letters, and any images, tables or code that belong to it. |
| FR-5 | The user can move between the questions of the selected exam: next, previous, and direct jump to a question number. Navigating is the only interaction with questions. |
| FR-6 | Questions that share one base text (for example "read the text and answer the next two questions") show that text with every question that depends on it. |
| FR-7 | Switching exams, then returning, behaves predictably (see Open question Q6 for whether position is remembered). |
| FR-8 | No control exists for selecting an option, revealing a correct answer, searching, filtering or annotating. |

### Content fidelity

| ID | Requirement |
| --- | --- |
| CF-1 | Every question of both exam files is present, in the original order, with the original numbering: 70 for DATAPREV 2026 (options A to E) and 60 for PPSA 2025 (options A to D). |
| CF-2 | Statements and options reproduce the official text word for word, including inline formatting that carries meaning (underlined or quoted terms, Roman-numeral assertion lists, V/F parenthesis lists). |
| CF-3 | Images are the images embedded in the official file (photographs, charts, cartoons, diagrams, with their source captions). They are extracted, not redrawn. |
| CF-4 | Tables and code (SQL, Java and similar) are reproduced as real structured text, preserving columns, row order and indentation. Where text reproduction cannot be faithful, the original region is shown as an image instead. |
| CF-5 | Nothing is added to a question that the official document does not contain. Explanations, commentary and metadata that the document does not show are not displayed. |
| CF-6 | Each question can be traced back to its source file and page (kept in the content data, not necessarily shown). |
| CF-7 | The prototype never shows an answer key (see Areas of concern, item 2). |

### Responsive and experience

| ID | Requirement |
| --- | --- |
| RX-1 | The whole flow works on desktop and on a phone-width screen, from the same design. |
| RX-2 | On narrow screens the sidebar becomes a collapsible navigation that does not cover the question while reading. |
| RX-3 | Long content (long base texts, wide tables, code) stays readable at every width: no clipped or horizontally scrolling page; wide tables and code scroll within their own block. |
| RX-4 | Reading comfort is a first-class goal: this is a reading product for long sessions. Line length, type size and spacing are decided in the Design System with that in mind. |

### Visual identity, Design System and Motion

| ID | Requirement |
| --- | --- |
| VD-1 | The identity, Design System, layout and animations are consistent across every screen and state, and approved by Ian. |
| VD-2 | The Design System is the single source of tokens (color in light and dark, type scale, spacing, radius) and component rules, and the prototype consumes it rather than restating values. |
| VD-3 | Motion supports orientation (selecting an exam, moving between questions, opening and closing the narrow-screen navigation). It respects the system "reduce motion" preference. |
| VD-4 | Light and dark appearance both exist, following the system setting. (Proposal: see Open question Q5.) |

### Accessibility (proposal)

The intent does not state an accessibility target. The playbook expects a policy skill for UX; none exists. This spec proposes, for Ian's decision (Q5): WCAG 2.2 level AA as the working target, with full keyboard operation of the flow, visible focus, sufficient contrast, alternative text for every image (the exam's own caption where it exists), and a semantic reading order.

### Constraints carried from the intent

- A prototype, not a production product.
- Process follows the playbook only, with each stage and approval point moving forward only on Ian's explicit approval.
- The Design System and prototype are made with the Artifacts built into Claude, because standalone Claude Design shuts down on 2026-12-14.
- This spec and the intent are versioned in git and are the record of what was asked and decided.

## Design

### Experience overview

One screen family, two regions: **navigation** (exams) and **reading** (a question). All content is static, bundled with the prototype.

```
Desktop                                  Phone
+----------+---------------------+       +-----------------------+
| Exams    | Question 12 of 70   |       | [menu]  DATAPREV 2026 |
| -------- | ------------------  |       |-----------------------|
| DATAPREV | Base text (if any)  |       | Question 12 of 70     |
| PPSA     | Statement           |       | Base text, statement, |
|          | (A) ... (E)         |       | options               |
|          | [prev] [jump] [next]|       | [prev] [jump] [next]  |
+----------+---------------------+       +-----------------------+
```

### Screens and states

| Screen | Purpose | Notes |
| --- | --- | --- |
| Home (no exam selected) | First thing seen on opening (FR-1). | Sidebar visible with both exams. The main region invites choosing an exam. See Q3 on whether it auto-opens one. |
| Exam open | Shows the selected exam at its first question (FR-3). | Sidebar marks the selected exam. Header shows exam identity and progress "N of total". |
| Question view | Reads one question (FR-4, FR-6). | Shared base text and media shown with the question. |
| Question navigator | Jump to a number (FR-5). | A compact grid of numbers, grouped by exam section (see Content model). It contains no correctness or status information. |
| Narrow-screen navigation | Phone version of the sidebar (RX-2). | Opens over or beside content and closes on selection. |
| Loading, error, empty | Required states. | Ian listed these states while shaping the flow, but the intent does not mention them. See Q4. |

### Content model (design level, not a database)

The prototype needs content as static data, not a data layer. Logical shape:

- **Exam:** id, name, year, position, specialty, exam board, exam date, source file, sections, questions.
- **Section:** name, question range. DATAPREV 2026 has general knowledge (Portuguese, English, logical-mathematical reasoning, current affairs and AI) and specific knowledge. PPSA 2025 starts with Portuguese and English. The exact sections and ranges of both exams are to be confirmed during content preparation.
- **Shared text block:** a base text and media that several questions refer to, with the question range it covers.
- **Question:** number, statement, optional shared text block, options (letter and text), media, tables, code, source page.
- **Asset:** an image extracted from the source file, with caption, source credit and alternative text.

### Content sourcing (answers the intent's first open question)

The prototype's content is prepared once, before or during the prototype build, by extracting text and images from the two official PDFs and checking the result against the page images, question by question. The app itself does no PDF reading; "advanced PDF reading" stays out of scope.

What the two files contain, observed while writing this spec:

| Element | DATAPREV 2026 (Tipo 1) | PPSA 2025 (Desenvolvimento de Sistemas) |
| --- | --- | --- |
| Pages | 20, single exam booklet, two-column layout | 18, "prova matriz", reflowed layout, two columns |
| Shared base texts | Yes (several, across Portuguese and English) | Yes (Portuguese questions 1 to 10, English 11 to 16) |
| Images | Photos, a chart, a cartoon, diagrams, logos | Photos, diagrams, an algorithm figure |
| Tables and code | Normalization table, SQL, Java | To be confirmed during preparation |
| Answer key inside the file | No | Yes: each question carries "(Correta: X)" |

Fidelity check procedure (proposed): per question, a side-by-side comparison of the prepared question against the source page image, with a recorded result. Ian reviews a sample, plus every question that contains a table, code or image.

### Design System and Motion approach

Per the playbook, brand, design system, motion, screens and the clickable prototype are the Design stage. Per the Artifact types available in Claude today, the Design System is a **Design System** artifact (tokens, components with live previews, guidelines) and the screens and prototype are **Design** artifacts. They are built in that order, because each consumes the previous one. The visual direction itself (identity, palette, type) is not decided here: it is the output of the Brand and Design System work and needs Ian's approval.

Design principles proposed by this spec, from the intent's stated reasons for earlier failures:

1. **Content first.** Exam content is the interface; chrome stays quiet.
2. **Fewer decisions per screen.** One task at a time: choose an exam, read a question, move on.
3. **Consistent by construction.** Everything that appears twice comes from one Design System component.
4. **Motion explains, never decorates.** Every animation answers "where did that come from or go to".

### Approval points inside Stage 2 (adaptation)

The playbook treats the whole Design stage as one step. The intent records that Ian wants to approve each part. Proposed approval points, in order (see Q1):

1. This spec.
2. Brand Guidelines.
3. Design System (including Motion).
4. Screens and the whole flow.
5. Clickable prototype, followed by Design Review against the approval criteria below.

Only the first is official in the playbook's vocabulary (the spec review). The rest are an adaptation requested by Ian.

## Traceability to the intent's approval criteria

| Intent criterion | Requirements | How it is checked |
| --- | --- | --- |
| See and select DATAPREV 2026 and PPSA 2025 in the sidebar | FR-1, FR-2, FR-3 | Walk through the prototype on desktop and phone. |
| Read and navigate the questions of both exams | FR-4, FR-5, FR-6, CF-1 | Navigate 70 and 60 questions end to end. |
| Statements, options, images and tables faithful to the original | CF-1 to CF-6 | Per-question comparison against the source page. |
| Adequate experience on desktop and mobile | RX-1 to RX-4 | Review at desktop and phone widths, light and dark. |
| Consistent identity, Design System, layout and animations, approved by Ian | VD-1 to VD-4 | Design Review, with Ian's approval at each approval point. |
| Whole flow in the interactive prototype | FR-1 to FR-5 | Clickable prototype, run from opening to the last question of each exam. |

## Open questions

Carried forward from the intent:

- **Intent Q1: how does exam content move from PDF to prototype faithfully?** Answered at design level (Content sourcing). Still open: who checks fidelity and how much (Q7).
- **Intent Q2: how is the Design stage split into approval points?** Proposed above, needs Ian's decision (Q1).

New:

- **Q1. Approval points.** Is the five-point sequence above what Ian wants? Recommendation: yes.
- **Q2. Names for the exams in the sidebar.** For example "DATAPREV 2026" with position and exam board as secondary text, and "PPSA 2025" (Pré-Sal Petróleo). Only one position per exam is in scope. Is that enough, or should the sidebar anticipate more positions or years?
- **Q3. Landing behavior.** Does the app open with no exam selected, or open the last or first exam? Recommendation: no exam selected on first open, since choosing an exam is step 3 of the flow.
- **Q4. Loading, error and empty states.** All content is static in the prototype, so true loading and error cases may not exist. Should the Design stage still design them as part of the Design System (for later releases) or leave them out of this release? The intent does not list them.
- **Q5. Dark mode and accessibility target.** Are light and dark both required, and is WCAG 2.2 AA the right target? The intent says nothing on either.
- **Q6. Position memory.** Should the prototype remember the last question per exam while switching between exams? Recommendation: yes within a session, no persistence.
- **Q7. Fidelity review.** Is Ian reviewing a sample plus every question with a table, code or image (proposed), or every question?
- **Q8. How to treat an annulled question.** See Areas of concern, item 3.
- **Q9. Repository location.** This file is placed at `intent/spec.md`, next to `intent.md`, since the playbook says to commit the spec alongside the intent. Is that the location Ian wants?

## Conflicts

1. **"No extra stages" vs. approval at each part.** The intent's process constraint forbids extra stages, while Ian wants to approve Brand, Design System, Motion, screens and prototype separately. This spec reconciles them by keeping one Stage 2 (Design) and treating the parts as approval points inside it, and labels that as an adaptation. If Ian wants the strictly official shape, the approval points collapse into one review of the finished prototype.
2. **Prototype before Build vs. "design" scope.** The playbook puts the mock-up in Stage 2 (Design), so building the clickable prototype with Artifacts belongs here and is not Build. Ian's rule "no Claude Code implementation before the prototype is approved" is consistent with that, but only if the prototype is built with Artifacts, not as a code project. Nothing in this spec requires code in the repository yet. Decision for Ian: confirm that the prototype is delivered as Artifacts and that the repository only holds the documents until Stage 3.
3. **Faithful to the original vs. no PDF reading.** Fidelity requires reading the PDFs, and "advanced PDF reading" is out of scope. Resolved by treating it as one-off content preparation, not an app feature. If that preparation is judged to be "reading PDFs", the intent's scope line needs clarifying.
4. **Intent says "approved", PR #27 is open.** The intent file declares itself approved, but its pull request has not been merged, and the playbook records acceptance as the merge. Written on the reading that Ian's approval stands. Needs confirmation.

## Areas of concern

1. **No contradicting policies could be tested.** The playbook has Claude check the spec against brand, security, compliance and UX skills. None exist yet (item 7), so no contradiction was found only because there was nothing to contradict.
2. **PPSA source contains the answer key.** The only official file for the PPSA position in the project is a "prova matriz", which prints "(Correta: X)" under each question title. It is the file the intent names. The prototype must not show it (FR-8, CF-7), and extraction must remove it. The same file's layout is reflowed, so "faithful to the original exam" means the content of the matrix file, not necessarily the printed booklet. If the original booklet exists, Ian should add it and decide which one is authoritative.
3. **Annulled question.** In DATAPREV's definitive answer key (Tipo 1, Desenvolvimento de Software), question 58 is marked as annulled. The question is still in the booklet. Showing it unchanged is faithful; hiding or marking it needs an explicit decision (Q8) and, since answer checking is out of scope, no key information should appear either way. Annulments in the PPSA key were not checked and need the same review.
4. **Volume of manual verification.** 130 questions with shared texts, images, tables and code make fidelity checks the largest effort in this stage. The risk is a silent transcription error that is only caught late. A per-question source page link (CF-6) and a recorded check reduce it.
5. **Image rights and captions.** Some images carry third-party credits (for example a cartoon and stock photos with source URLs in the official file). They are shown with the captions the exam prints, for personal prototype use only. Opening the product to other users later would need a rights review.
6. **Single-position scope.** Both exams contain many positions in the same folder. Only one position each is in scope. Anything that implies more (sidebar structure, naming) is a future release's decision, and this spec avoids designing for it.
7. **Missing policy skills and brand.** Brand, security, compliance and UX skills do not exist in the project. The playbook expects them. For this release, security and compliance are largely moot (no users, no data, no backend), brand and UX are produced by the stage itself, and the accessibility target is a proposal until Ian decides (Q5). Recommendation: no extra skill is created now; the Design System becomes the brand and UX policy for later stages.
8. **Design tool transition.** Standalone Claude Design shuts down on 2026-12-14. The approach here relies only on the Artifact types available today. If those change before the prototype is approved, this spec needs updating.
9. **Static data shapes later work.** The prototype uses static data. Decisions made now about how content is structured will influence the Stage 3 plan and any later database. They are kept at design level here on purpose.

## Next step

Ian reviews this spec: the open questions (Q1 to Q9), the conflicts and the areas of concern, especially items 2 and 3. After approval and a merge of both `intent.md` and `spec.md`, the next piece of work is Brand Guidelines, the first approval point inside Stage 2. Stage 3 (Build) does not start until Ian approves the prototype.
