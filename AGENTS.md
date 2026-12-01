# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents are in English. Work follows GitHub Flow: branch, pull request into `dev`.

## Intent and design spec

- The approved versions are tracked together on `dev` in [intent/intent.md](intent/intent.md) and [intent/spec.md](intent/spec.md).
- Review changes in the separate Intent and Spec documents in Claude Projects or in Open Artifact. Use the committed Markdown as the reference for the current approved revision.
- Open Artifact is optional.
- The current scope is brand identity exploration within Stage 2 (Design). Existing and new directions remain proposals until explicitly approved by the owner. Do not advance to Design System, Motion, screens, the interactive prototype, or Stage 3 (Build) without the owner's approval.

## Portable artifacts

- Open the native folders with Open Artifact 0.17.0 or a compatible release: `artifacts/intent` and `artifacts/spec` are Docs, and `artifacts/exams-app` is a Design System. The Exams App brand artifact is a proposal pending approval. The Artifacts in artifacts/brand-exploration are optional, editable Open Artifact representations of the Claude exploration boards. Preserve the previous boards as exploration history.
- Use the native folders as the shared editable source. Keep the approved Markdown in `intent/`.
- Run the Open Artifact `check` command for each changed native folder. For Docs, export `--tab Intent` or `--tab Spec` to a temporary Markdown file and compare it with its counterpart in `intent/`, allowing only line-ending normalization. Include both representations in the same PR when the owner approves a content change. The `Spec (historical)` tab in Intent is retained for reference and excluded from that export.
- Keep native Doc tab files and `doc/.sessions.json` together. The latter holds writer ID counters used by the editor. Review both for public-repository suitability. Keep new local history, runtime state, share links, logs and scratch files out of Git. The existing tracked history indexes are baseline metadata; do not stage their subsequent local changes. Keep private comments, reference PDFs and credentials out of the public repository.
- Apply agreed changes from Claude Projects to the native source and Markdown in one PR. After merge, align the Claude Docs to that commit and record the commit reference. The originals in Claude retain their own comments and history.
