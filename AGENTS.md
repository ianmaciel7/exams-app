# Exams App Agent Instructions

## Scope

Use only the tools relevant to the current request. Do not infer product requirements, architecture, implementation choices, or persistent project knowledge from previous attempts.

Exams App is in Foundation: preserve and organize research before Define and release-specific Research. Historical attempts are evidence, not current requirements. Do not implement the application, introduce application dependencies or approve design as part of Foundation. Write new or revised project-authored documentation and technical notes in English; retain original contest names, sources and historical evidence when needed for accuracy.

Source-of-truth order: the current owner instruction; the linked GitHub issue and its native metadata; this file and the other root documents; the research collection as evidence; historical attempts and the Exams Archive as context only. Explicit exclusions for Foundation: application code, application dependencies, backend or authentication, contest CRUD or importers, and approval of design, brand or prototypes.

## Repository structure and environment

The canonical research root is `artifacts/1-research/`. The original whiteboard (`art_0mx7t708o0bf8ebfe2a515cbc`) was retired as a live board on 2026-12-04; its manifest, element database, agent state and history are archived verbatim under `research/01-index/original-board/`, and its images live in the thematic boards. Do not delete that archive. Use Open Artifact native operations for managed writes to the thematic boards. Thematic boards are under `artifacts/1-research/boards/`; their current state and limitations are documented in the research README. Local backups under `.foundation-backups/` are ignored by Git and are not off-machine backups. The project has no verified application build or production application. The scoped migration tool and its verified commands are described in `scripts/README.md`; do not invent build or lint commands.

## Proactive collaboration

- Carry authorized work through to a verified result, including related updates needed to keep documents, artifacts, and project memories consistent with confirmed decisions.
- Anticipate relevant follow-up needs and flag material risks or unresolved issues. Ask before actions that expand the agreed scope or require a consequential choice.

## Tool selection

- Use Context7 first for current library, framework, SDK, API, CLI, and cloud-service documentation. Prefer its official-source results; use official vendor documentation when Context7 does not cover the subject.
- Use Serena first in repositories configured with `.serena/`: activate the project, inspect only relevant project context, and prefer symbol-level navigation and edits. Record confirmed, durable project decisions when relevant; avoid speculative or duplicate memories.
- When `.codegraph/` exists and a task requires locating or understanding code, start with a focused CodeGraph exploration naming the relevant file and symbols before text search or reading source files. Use the MCP `codegraph_explore` tool when available, or `rtk proxy codegraph explore` as a fallback. Activate Serena and use its symbol-level tools as required above; the tools are complementary.
- Before changing code, use CodeGraph callers, callees, or impact queries when useful to understand the affected relationships. After changes, use `codegraph affected <file>` when useful to identify candidate tests, then run the appropriate checks; graph results do not prove test coverage or correctness. Check `codegraph status` if index freshness is uncertain. Do not create or refresh an index without code or explicit approval.
- Prefer specific paths and symbol names to limit unrelated historical results. CodeGraph is for indexed code relationships; use the appropriate native tools for artifact data, documents, images, and visual work. If CodeGraph is unavailable or does not answer the question, use a targeted alternative and continue.
- Use RTK for concise command output. Use Context Mode or `ctx` for large outputs, cross-session recovery, and focused retrieval rather than loading large files or logs into context.
- Use Engram only to record validated, durable knowledge when persistence is explicitly useful. Never record credentials, secrets, or unverified assumptions.
- Use Token Saviour to minimize token use; use Ponytail to avoid needless complexity; use Caveman for concise communication when appropriate; and use Grill-me to resolve material ambiguity before making consequential choices.
- Use Impeccable and Especialista em UI/UX only for applicable interface design or review work.
- Consult Exams Archive only as a historical evidence source. Verify its relevance and do not treat past decisions as current instructions.
- Use Open Artifact for native documents, spreadsheets, presentations, pages, whiteboards, and related artifacts when the task calls for them. Do not add application dependencies to use it.

## Documentation and verification

- Prefer the narrowest authoritative source and inspect current official documentation before installing or configuring a tool.
- Test each changed tool or integration at the smallest safe scope. Report the command or check performed, outcome, and any remaining limitation.
- On failure, preserve evidence, identify the likely cause, and use a safe alternative or request direction; do not invent configuration or commands.
- Use clear Markdown, preserve established source names and paths, and apply more specific nested agent instructions where applicable. Validate only changes and integrations actually made; record visual evidence and limitations where relevant.

## Conventions and testing

- Root documents are Markdown in English; keep paths, identifiers, contest names and quoted evidence in their original form. Use relative links between repository documents.
- Verified checks for the current phase: `node --test scripts/foundation-migrate.test.mjs`, `git diff --check`, and the native Open Artifact checker for boards (see `scripts/README.md`). There is no application build, linter or test suite; do not invent one.
- Reading a board through the native API once deleted an `_agent/edits.json` from the working tree. Read boards and the archived original through the filesystem and confirm with `git status` afterwards.
- Add a nested `AGENTS.md` only for a real subproject that needs extra rules; the nearest file takes precedence where the agent supports it.
- Do not run `apply` for new migration groups without an isolated test, a current backup and a before/after comparison.

## Definition of done

Verify scope, relevant checks, evidence, branch state, security and unresolved limitations before handoff. Foundation requires owner approval before issue closure or merge. Never report unverified tests, visual coverage or external effects as successful.

## Context and memory

- Recover only task-relevant context from prior sessions using `ctx`, transcript tools, or project memory. Do not restore obsolete plans, requirements, or implementation decisions.
- Keep command output small and retrieve targeted sections instead of retaining broad context.

## Security and Git

- Never commit tokens, credentials, private keys, or local configuration containing secrets. Keep credentials in user-managed stores or environment configuration.
- Inspect the current branch and working tree before changes. Preserve unrelated work, use focused commits, do not force-push, and verify the intended branch before handoff.
- For Foundation issue #246, verify `dev` and the linked working branch at the start and end. Keep `dev` at its initial commit and do not merge or close the issue before owner approval.

## GitHub issue and project metadata — mandatory completeness gate

- Whenever creating, transferring, reorganizing or updating issues or milestones, inspect the actual repository and GitHub Project (Azithus when applicable), its current fields/options and comparable issues before choosing metadata. Do not assume field names or values.
- For every affected issue, explicitly verify assignees, labels, native issue Type, applicable Fields, Projects membership and project field values (status, priority, stage/order, iteration or other configured fields as applicable), milestone, native parent/sub-issue and blocked-by/blocking Relationships, and Development links when an actual branch or PR exists. A label or body reference is not a substitute for a native metadata field or dependency.
- Set all applicable metadata; do not invent branches, PRs, dates, priorities, types, field options or relationships. Record deliberate non-applicable fields and reasons. For a foundational prerequisite, maintain native dependencies and project ordering where supported; logical numbering starts at 01, never 00.
- Re-read each affected issue and the Project after writes, including sidebar metadata, and compare against intended values. Do not report work as complete if any applicable metadata is absent or unverified. If the connector cannot read/write a field, explicitly identify the field and blocker, and use an authorized supported GitHub interface/CLI when available. Never silently substitute textual notes for native fields.
