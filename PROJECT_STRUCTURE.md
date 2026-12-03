# Exams App — Project Structure

This document defines the lightweight AI-native project organization for Attempt 02 and future releases. The six SDLC stages follow the Anthropic playbook; the numbered artifact groups are project conventions, not mandatory industry stages.

## 1. Workspace

    Exams App
    ├── Product
    │   ├── P.1 Ideas
    │   ├── P.2 Research
    │   └── P.3 Roadmap
    ├── Releases
    │   └── v0.1.0
    │       ├── 1. Plan
    │       │   └── 1.1 Intent
    │       ├── 2. Design
    │       │   ├── 2.1 Specification
    │       │   ├── 2.2 Explorations
    │       │   ├── 2.3 Brand Guidelines
    │       │   ├── 2.4 Design System
    │       │   └── 2.5 Interactive Prototype
    │       ├── 3. Build
    │       │   ├── 3.1 Implementation Plan
    │       │   └── 3.2 Implementation
    │       ├── 4. Test
    │       ├── 5. Deploy
    │       └── 6. Maintain
    └── Archive
        └── Attempt 01

The numbering identifies artifacts, not rigid sequential gates. Future releases are created only when justified. A release may group several changes; significant changes can have their own Intent, Spec and Implementation Plan. Small fixes need only proportionate documentation.

## 2. Product discovery

| Artifact | Native format | Purpose |
| --- | --- | --- |
| P.1 Ideas | Whiteboard | Freeform colored sticky notes, affinity groups, questions, possibilities and experiments. |
| P.2 Research | Docs or Whiteboard | Evidence, benchmarks, references and source links. |
| P.3 Roadmap | Whiteboard or Docs | Select goals and scope for upcoming releases. |

Current focus: P.1 Ideas. Ideas are hypotheses, not approved requirements. Explore freely, group related ideas, and select a release goal before formalizing Intent. No additional official Stage 0 is required.

## 3. Release workflow

| Stage | Artifact | Purpose |
| --- | --- | --- |
| 1.1 Plan | Intent | Docs: problem, audience, outcome, scope, constraints and success criteria. |
| 2.1 Design | Specification | Docs: requirements, states, behaviors and acceptance criteria. |
| 2.2 Design | Explorations | Design canvas: alternatives, sketches, flows, page patterns and experiments. |
| 2.3 Design | Brand Guidelines | Design or Docs: identity and usage rules. |
| 2.4 Design | Design System | Native system: tokens, components, states, layouts, accessibility, motion and interaction patterns. |
| 2.5 Design | Interactive Prototype | Design canvas or Page: representative data and working interactions. |
| 3.1 Build | Implementation Plan | Docs: architecture, stack, sequencing and verification. |
| 3.2 Build | Implementation | Source code and pull requests. |
| 4. Test | Verification | Automated tests and relevant visual, behavioral and accessibility evidence. |
| 5. Deploy | Release | Version tag, release notes, CI/CD and deployment verification. |
| 6. Maintain | Feedback | Defects and improvements feeding the next change. |

Explore before committing. Specifications, visual explorations, design systems and prototypes may evolve together. Use experimental prototypes early; do not treat experimental code as production code by default. Discuss uncertain requirements with the owner, reconcile contradictions, and obtain explicit owner approval for the design handoff and production Build. Test may overlap with implementation. Do not force every activity into a separate document or gate.

## 4. Evolution and versioning

Brand, Design System, motion, app shell, page patterns, architecture, specification and prototype may all change in every release. Reuse what works, revise what does not, and validate changes. Preserve historical states with Git commits and tags instead of duplicating entire artifact trees. Keep one canonical active source per artifact. Record the approved revision associated with each released version. Create release-specific artifacts only when needed.

Use semantic software versions such as v0.1.0, v0.1.1 and v0.2.0. Prerelease identifiers refer to actual prerelease builds. Attempt 01 is an archived experiment, not a shipped release.

## 5. Repository layout

Target structure, created incrementally; no empty scaffolding or automatic migration is required.

    exams-app/
    ├── PROJECT_STRUCTURE.md
    ├── README.md
    ├── AGENTS.md
    ├── CLAUDE.md
    ├── artifacts/
    │   ├── product/
    │   │   ├── ideas/
    │   │   ├── research/
    │   │   └── roadmap/
    │   ├── intent/
    │   ├── spec/
    │   ├── explorations/
    │   ├── brand/
    │   ├── design-system/
    │   ├── prototype/
    │   └── implementation-plan/
    ├── docs/
    │   ├── references/
    │   └── releases/
    ├── archive/attempt-01/
    ├── src/                 # after Build approval
    ├── tests/               # as needed
    └── .github/

Native Open Artifact folders are canonical. Generate Markdown exports of native Docs on demand instead of maintaining competing copies. GitHub Pages is a read-only projection of Product, Releases and Archive. Preserve historical URLs. Follow AGENTS.md for validation, GitHub Flow and Claude synchronization; resolve archive mapping before modifying old Claude artifacts. Never commit private PDFs, secrets or runtime state.

## 6. Project memory

The active .serena/memories/MEMORY.md starts empty. Do not reconstruct or repopulate deleted memory files. Read this document, AGENTS.md and the active artifacts for current project decisions. Historical material in archive/attempt-01 is reference only.

## 7. References

- Anthropic: https://claude.com/resources/articles/the-ai-native-sdlc-playbook
- Figma: https://www.figma.com/best-practices/team-file-organization/
- Vercel: https://v0.app/docs/projects
- GitHub Releases: https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases
- Semantic Versioning: https://semver.org/
