# Neutral question gutter — owner-selected component direction

Decision: 2026-11-29. The owner selected the second recovered example (Arc) for its discreet gray question number. This selection applies to the numbering component, not the Arc palette, typography family, navigation, logo or final identity.

The source [index.html](index.html) is a new revision derived from the [Current study](../current-study/README.md), whose exact historical HTML and evidence remain intact. Original numbering-only revision: [ca6c8e4](https://github.com/ianmaciel7/exams-app/commit/ca6c8e40ccc399aca3935c4f27d9adce561c0248), Git blob `8005b0192dfca70dc659b7fb804d0875fe8933aa`. Previous static logo revision: Git blob `add647ce74c54e8c6da8ce86cf6037e69e0493c1`. Temporary animated logo revision: Git blob `f412a8c5281eea700fcbb3ac545917b04902009e`. The Arc reference source was inspected: 23px number, weight 500, 10px label above it, 53px margin column and 20px gap. Retain that anatomy. The neutral color pair below is a proposed implementation of the owner's gray preference, independent of the existing study's cobalt accent.

| Role | Light | Dark |
| --- | --- | --- |
| Question index and label | #60646C | #B6BAC3 |

Desktop: number 23px, weight 500, tabular numerals; label 10px, weight 500, with 3px bottom gap; column 53px and gap 20px. No decorative background, circle, border or elevation. Align the statement and alternatives in a separate column. Increase the question grid cap from 700px to 723px in this study to preserve its 650px reading column. Mobile uses an inline label and number at 13px above the statement rather than sacrificing reading width. The mobile breakpoint is inherited from Current and is not a final release breakpoint. The label remains visible and accessible; preserve original question order and continuous numbering between pages.

## Scope and verification

The study retains Current's cobalt palette and existing sample data solely as a comparison baseline. The original two-question demo, language limitations and simulated submission are not the ten-question release or real backend. Existing question selection, feedback, explicit submission, safe simulated retry, drawer and pagination remain. The independent CI checks exact blob provenance, neutral colors, number and label dimensions, desktop column separation, mobile stacking, representative responses, retry and theme. Full accessibility, zoom/reflow, long index values, localization, native editable integration and actual product validation remain pending. The final logo remains unresolved; the subsequent owner request selects a standalone symbol presentation for exploration.

This is an approved component direction for subsequent identity explorations, not approval of a whole Mockup or transition from High-Fidelity Wireframe. See #23 and #24.

## Header logo revision

The previous standalone 28px symbol replaced the generic icon and adjacent text in expanded navigation and the phone drawer. It reused the geometry of the existing [provisional mark](../../designs/exam-app-identity/project/assets/Logos/exam-app-mark.svg), mapped to the study's existing navigation accent and on-action color roles. The 24px collapsed mark is inside the unchanged toggle hit target; the expand glyph appears on hover/focus or remains visible on no-hover inputs. The logo has an accessible image name, while the toggle keeps its action name. No identity asset or canonical palette is replaced. The capture CI additionally checks the expanded, collapsed and open-drawer treatments.

## Temporary animated character benchmark

Owner requested a temporary Grok Bot-like avatar before developing a distinct final identity. The study replaces the earlier provisional header/drawer/rail mark with an independently authored circle and two tilted pill eyes, monochrome with inversion in dark mode. The existing navigation sizes, labels, hover/focus behavior and question workspace remain intact. Three CSS animations implement a subtle body deformation, gaze and blink in a 5.6-second cycle; reduced motion disables them. This is an idle brandmark, not a persistent AI agent, and it does not represent answer submission or other product states. The design is intentionally temporary and not a final approved mark. Reference: [official design article](https://x.ai/news/designing-grok-bot); [independent reconstruction research notes](https://github.com/ThePeeps191/grok-bot-characters). No external code or proprietary asset copied. Timing and geometry are independently chosen; exact motion parity with the official avatar is unverified. Existing capture checks additionally seek animation frames and verify reduced motion. Historical static mark remains available in Git history. No change to canonical identity tokens, boards or release stage.
