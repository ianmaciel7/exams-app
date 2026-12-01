# AGENTS.md

Personal exam-prep system (Exams App). Conversation with the owner is in Portuguese; project documents are in English. Work follows GitHub Flow: branch, pull request into `dev`.

## Artifacts

Documents and other artifacts live in `artifacts/`, one folder per artifact (for example `artifacts/intent/`).

- Each artifact folder holds two formats side by side:
  - the Open Artifact format (community tool, [JimLiu/open-artifact](https://github.com/JimLiu/open-artifact), not an Anthropic product), for example `doc/doc.json` for a document. It is the editable source. Do not edit it by hand; use Open Artifact.
  - the Markdown export (for example `artifacts/intent/intent.md`), which is what the AI-native SDLC playbook and other AIs read. Never edit it by hand; regenerate it from the Open Artifact source in the same commit.
- Do not keep a second copy of a document outside `artifacts/`.
