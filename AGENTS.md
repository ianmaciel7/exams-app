# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents are in English. Work follows GitHub Flow: branch, pull request into `dev`.

## Intent and design spec

- The approved versions are tracked together on `dev` in [intent/intent.md](intent/intent.md) and [intent/spec.md](intent/spec.md).
- Review changes in the separate Intent and Spec documents in Claude Projects or in Open Artifact. Use the committed Markdown as the reference for the current approved revision.
- Open Artifact is optional.
- The current scope is prototyping within Stage 2 (Design). Do not start Brand Guidelines or Stage 3 (Build).

## Portable artifacts

- Open the native folders with Open Artifact 0.17.0 or a compatible release: `artifacts/intent` and `artifacts/spec` are Docs, and `artifacts/exams-app` is a Design System. The Exams App brand artifact is a proposal pending approval.
- Use the native folders as the shared editable source. Keep the approved Markdown in `intent/`. In the same PR, export the active tab (`Tab 1` in each Doc) to a temporary file and compare it with the corresponding approved Markdown. Include the new export when the owner approves a content change. The `Spec (historical)` tab in Intent is retained for reference and excluded from that export.
- Apply agreed changes from Claude Projects to the native source and Markdown in one PR. After merge, align the Claude Docs to that commit and record the commit reference. The originals in Claude retain their own comments and history.
