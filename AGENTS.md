# Exams App Agent Instructions

## Scope

Use only the tools relevant to the current request. Do not infer product requirements, architecture, implementation choices, or persistent project knowledge from previous attempts.

## Proactive collaboration

- Carry authorized work through to a verified result, including related updates needed to keep documents, artifacts, and project memories consistent with confirmed decisions.
- Anticipate relevant follow-up needs and flag material risks or unresolved issues. Ask before actions that expand the agreed scope or require a consequential choice.

## Tool selection

- Use Context7 first for current library, framework, SDK, API, CLI, and cloud-service documentation. Prefer its official-source results; use official vendor documentation when Context7 does not cover the subject.
- Use Serena first in repositories configured with `.serena/`: activate the project, inspect only relevant project context, and prefer symbol-level navigation and edits. Record confirmed, durable project decisions when relevant; avoid speculative or duplicate memories.
- Use CodeGraph before text search when `.codegraph/` exists; use it to trace symbols, callers, dependencies, and code relationships. Do not create or refresh an index without code or explicit approval.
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

## Context and memory

- Recover only task-relevant context from prior sessions using `ctx`, transcript tools, or project memory. Do not restore obsolete plans, requirements, or implementation decisions.
- Keep command output small and retrieve targeted sections instead of retaining broad context.

## Security and Git

- Never commit tokens, credentials, private keys, or local configuration containing secrets. Keep credentials in user-managed stores or environment configuration.
- Inspect the current branch and working tree before changes. Preserve unrelated work, use focused commits, do not force-push, and verify the intended branch before handoff.

## GitHub issue and project metadata — mandatory completeness gate

- Whenever creating, transferring, reorganizing or updating issues or milestones, inspect the actual repository and GitHub Project (Azithus when applicable), its current fields/options and comparable issues before choosing metadata. Do not assume field names or values.
- For every affected issue, explicitly verify assignees, labels, native issue Type, applicable Fields, Projects membership and project field values (status, priority, stage/order, iteration or other configured fields as applicable), milestone, native parent/sub-issue and blocked-by/blocking Relationships, and Development links when an actual branch or PR exists. A label or body reference is not a substitute for a native metadata field or dependency.
- Set all applicable metadata; do not invent branches, PRs, dates, priorities, types, field options or relationships. Record deliberate non-applicable fields and reasons. For a foundational prerequisite, maintain native dependencies and project ordering where supported; logical numbering starts at 01, never 00.
- Re-read each affected issue and the Project after writes, including sidebar metadata, and compare against intended values. Do not report work as complete if any applicable metadata is absent or unverified. If the connector cannot read/write a field, explicitly identify the field and blocker, and use an authorized supported GitHub interface/CLI when available. Never silently substitute textual notes for native fields.
