# Neutral question gutter — owner-selected component direction

Decision: 2026-11-29. The owner selected the second recovered example (Arc) for its discreet gray question number. This selection applies to the numbering component, not the Arc palette, typography family, navigation, logo or final identity.

The source [index.html](index.html) is a new revision derived from the [Current study](../current-study/README.md), whose exact historical HTML and evidence remain intact. Git blob `8005b0192dfca70dc659b7fb804d0875fe8933aa`. The Arc reference source was inspected: 23px number, weight 500, 10px label above it, 53px margin column and 20px gap. Retain that anatomy. The neutral color pair below is a proposed implementation of the owner's gray preference, independent of the existing study's cobalt accent.

| Role | Light | Dark |
| --- | --- | --- |
| Question index and label | #60646C | #B6BAC3 |

Desktop: number 23px, weight 500, tabular numerals; label 10px, weight 500, with 3px bottom gap; column 53px and gap 20px. No decorative background, circle, border or elevation. Align the statement and alternatives in a separate column. Increase the question grid cap from 700px to 723px in this study to preserve its 650px reading column. Mobile uses an inline label and number at 13px above the statement rather than sacrificing reading width. The mobile breakpoint is inherited from Current and is not a final release breakpoint. The label remains visible and accessible; preserve original question order and continuous numbering between pages.

## Scope and verification

The study retains Current's cobalt palette and existing sample data solely as a comparison baseline. The original two-question demo, language limitations and simulated submission are not the ten-question release or real backend. Existing question selection, feedback, explicit submission, safe simulated retry, drawer and pagination remain. The independent CI checks exact blob provenance, neutral colors, number and label dimensions, desktop column separation, mobile stacking, representative responses, retry and theme. Full accessibility, zoom/reflow, long index values, localization, native editable integration and actual product validation remain pending. The logo remains unresolved; no icon or wordmark replacement is implied by this number selection.

This is an approved component direction for subsequent identity explorations, not approval of a whole Mockup or transition from High-Fidelity Wireframe. See #23 and #24.
