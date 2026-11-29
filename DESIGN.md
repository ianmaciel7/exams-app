# Exam App — provisional design direction

## Overview

Current stage: High-Fidelity Wireframe — in progress; structural specification and visual review pending.

Operate mode: question content is primary; navigation supports the task. The active reference is [High-Fidelity](docs/releases/v0.1.0/high-fidelity-wireframe/README.md); the [approved Mid-Fidelity](docs/releases/v0.1.0/mid-fidelity-wireframe/README.md) is its preserved baseline. No production visual identity, typography, palette or design tokens are established.

## Layout and components

Align sidebar icons and text to a shared optical row center; align the Ghost trigger and workspace title to the header axis. Use a 36-unit row, 42-unit cadence, 16-unit icons and an 8-unit icon-to-label gap as provisional canvas geometry. Keep the selected background without a left indicator, preserve the flush internal seam, and distinguish selected from hover. Center the entire pagination group in the main region with equal page slots and explicit gaps between chevrons and labels; keep disabled boundary controls visually distinct. Align option feedback with the associated option; keep result and lock text consistently positioned. Preserve the 28-unit single-line choice cadence, line-dependent height, hanging labels, and 32-unit gap between question groups. These are board-specific measurements, not universal UI rules or final design tokens.

Keep grayscale native editable surfaces, whitespace instead of question dividers, and a single competition list without redundant headings. Maintain no decorative borders/cards. The first available item is selected by default. Answer is beneath all alternatives on the left; result occupies the same action region. Loading mirrors visible question geometry. Long text determines row height. Distinct neutral competition icon placeholders are illustrative, not final branding. Phone overlay drawer and competition-list failure recovery are approved behaviors; their wireframes and navigation loading remain subject to technical validation. Review both board themes and keep explanatory native notes outside frames.

## Colors and typography

Neutral grayscale structural study; semantic result labels do not rely on color alone. Use readable representative content and a stable hierarchy. Desktop truncation retains the full label for keyboard and hover discovery; phone drawer labels wrap without relying on hover. The fixed light artboard in the two board themes is not an approved app light/dark palette.

## Validation and shared source

`scripts/mid-fidelity-components.cjs` manages common header, navigation rows, Ghost trigger, pagination, answer feedback, long-content geometry and proposed studies. Run `node scripts/sync-mid-fidelity.mjs --write`, then `node scripts/check-boards.mjs`. Review actual rendered optical alignment, wrapping, contrast and state parity before stage closure. Functional focus, accessible names, target sizes and responsive behavior require a later prototype.

The six owner decisions are resolved. Exact responsive breakpoint, competition-list data source, safe-retry implementation and locale detection/English fallback verification require technical design and prototype validation. Exam-content translation is not implied. The navigation loading treatment remains a visual study. High-Fidelity structural and visual review, runtime, usability and accessibility validation remain pending.

The [responsive navigation decision](docs/releases/v0.1.0/product/README.md#responsive-navigation-decision) specifies the modal drawer and its focus and dismissal behavior. Prototype testing starts at 1024 CSS px.

## History and evidence

[Product](PRODUCT.md) owns product facts. [Release state](docs/releases/v0.1.0/current-state.json) owns the current planning status. [Previous design record with the full revision history](https://github.com/ianmaciel7/exams-app/blob/45e695cbdcb450c3851d603eee05aa8f62e066ac/DESIGN.md) preserves the earlier Sketch, Low-Fidelity and renderer workarounds; their old geometry and review status are not current requirements. [Archive design foundations](https://github.com/ianmaciel7/exams-app-archive/blob/main/docs/references/ui-ux-research-sources/design-foundations-and-state-transitions-2026-11-25.md) · [NN/g consistency](https://www.nngroup.com/articles/consistency-and-standards/) · [shadcn Sidebar](https://ui.shadcn.com/docs/components/sidebar) · [GOV.UK radios](https://design-system.service.gov.uk/components/radios/).

## Action controls and collapsed sidebar reveal — 2026-11-27

A Ghost sidebar trigger is available across workspace states. The collapsed rail shows only the compact provisional Exam App mark at rest on the shared header axis (`20 × 20` mark inside a proposed `44 × 44` hit target, keeping `68`-unit header-to-navigation cadence aligned with the expanded sidebar). On hover-capable desktop, hover, keyboard focus, or press swaps the contextual expand glyph into the exact same `44 × 44` hit area and center with zero duplicate control and zero layout shift. Reserve the expanded header for the future Exam App logo with a contextual collapse glyph. Final identity remains pending #10 review. Keep the expand glyph directly visible at rest on touch and no-hover devices. The phone drawer open (`panel-expand`) and close (`X`) controls occupy the exact same coordinates with distinct contextual glyphs. Distinct neutral competition cues (`comp0`, `comp1`) distinguish collapsed rail shortcuts; do not remove competition shortcuts without owner approval. Provide a localized accessible action name and expose expanded state. Use a desktop hover and focus tooltip (`Expand sidebar`) as supplementary help; tooltip anchoring, dismissal, and edge collision require prototype verification. Explicit activation opens or closes navigation. Collapse/expand preserves current page, selection, scroll context and answers.

Use one restrained neutral action-button family: 112 × 44 canvas units for Answer/Retry, unchanged dimensions during submission, a subtle disabled surface, distinct enabled/hover/pressed tones, and a single external keyboard focus outline. No scale/bounce, layout shift, decorative shadow or ripple. Hover and press are separate from submission state. Component studies cover Answer/Retry states, collapsed rail Logo-to-Icon Swap (Rest, Hover, Focus, No hover, Pressed, Expanded), navigation row states (Rest, Hover, Focus, Active, Active + hover, Active + focus), pagination control states (Rest, Hover, Pressed, Focus, Current with non-color bold + border + fill cues, Disabled boundaries, plus single-page omission), and answer-option states (pre-submit, selected + hover, selected + focus, evaluated locked, pending). Actual activation, keyboard, touch and motion remain for prototype verification.

Historical evidence: [Archive motion specification](https://github.com/ianmaciel7/exams-app-archive/blob/05a3ebd9dfae12f0346cb9f8e34181b8a4614288/docs/UI-MOTION-SPEC.md) and [motion evidence](https://github.com/ianmaciel7/exams-app-archive/blob/05a3ebd9dfae12f0346cb9f8e34181b8a4614288/docs/UI-MOTION-EVIDENCE.json), entries `reveal-overflow`, `peek-open`, `peek-close`. Reveal is not automatic peek: no panel opens on hover. The original old-branch source could not be fetched; the archive catalog supports the distinction, not a claim of exact historical parity. [shadcn Button](https://ui.shadcn.com/docs/components/radix/button) and [WAI disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) inform control states and accessible activation. The native board shows static states, not working effects.

## Surface hierarchy and boundaries (provisional) — 2026-11-27

Keep persistent App Shell boundaries flush and square (`0` provisional canvas radius): the expanded sidebar (`272`), compact sidebar (`240`), collapsed rail (`64`), and question reading surfaces meet along continuous square internal seams with zero unintended borders, outlines, double seams, or rounded outer/inner corner cutouts. Surface differentiation relies on neutral tone contrast (`#f1f1f1` navigation vs `#ffffff` question surface in the light wireframe) rather than divider strokes or card chrome.

Preserve rounded corners where semantically appropriate (all radius values remain provisional until Mockup):
- **Controls and interactive rows** (provisional `6`-unit candidate): `Answer` / `Retry` buttons, pagination buttons, navigation selection/hover rows, option rows, and the `44 × 44` rail Ghost trigger hover/focus background.
- **Contained samples and floating overlays** (provisional `12`-unit candidate): desktop tooltips, component specimen plates, and the phone overlay drawer's free inner edge (while anchoring flush `0` along viewport left/top/bottom edges).

Renderer note: Open Artifact v0.17.0 renders `type: "shape"` (`kind: "rect"` and `kind: "rounded"`) via WASM `shape_path_data` with a 12-unit corner radius and an automatic `rgba(0,0,0,.08)` / `rgba(255,255,255,.08)` inner contour when unstroked. To represent flush square App Shell surfaces accurately on the native editable board without altering upstream runtime code, `scripts/high-fidelity-components.cjs` emits App Shell frames, sidebars, and rails as plain SVG rectangles (`type: "image"`, `by: "agent"`), while preserving native rounded controls and focus outlines.

## Loading skeletons and feedback geometry — 2026-11-27

Question loading skeletons mirror the loaded question rhythm: heading bar, multi-line stem bars, five radio + option rows at `32`-unit pitch, and a `112 × 44` Answer placeholder, keeping question loading distinct from competition-list loading and recovery.

Question feedback (`Correct`, `Your answer`) stacks on its own line below option text at hanging indentation (`optionIndent: 28`), and `Incorrect answer` / `Answer locked` flow dynamically below the final alternative so labels never collide with long stems or wrapped options at `320`, `390`, `768`, `1024`, or `1280` widths.

## Focus-visible refinement — 2026-11-27

Use one external, continuous 2-unit neutral focus outline with a 3-unit clear separation from the button, matching its radius. Do not use stacked filled rectangles to simulate focus. The button itself does not change dimensions or fill when focused. Use the same principle for icon controls and adapt ring placement to radio/list controls. For the fixed light artboard, #666666 against #ffffff has approximately 5.74:1 contrast. These are exploratory canvas measurements, not production CSS tokens or a WCAG conformance claim. WCAG 2.2 2.4.7 (AA) requires visible keyboard focus; 2.4.13 (AAA) provides a more specific area/contrast benchmark. Test 1.4.11, 2.4.11, forced colors, keyboard navigation, focus obscuration, and actual rendered states in the prototype. Keep :focus-visible separate from hover, pressed, checked, selected, and pending. Do not disable the native focus indicator without a valid replacement.

Historical Mid-Fidelity specimen: Answer and Retry used a stable 112 × 34 canvas footprint. This measurement is superseded for the active High-Fidelity Wireframe by the proposed 112 × 44 footprint in `current-state.json`, the High-Fidelity stage README and `scripts/high-fidelity-components.cjs`. Default #333333, hover #262626, pressed #191919, disabled #f4f4f4, pending #eeeeee. The four-state comparison is shown against the same light surface as the workspace; disabled and pending remain in their corresponding workspace variants. These neutral values are not final tokens. Avoid bounce, scaling, decorative shadows, ripple, geometry changes, and animation-dependent feedback. The collapsed hover and keyboard focus specimens are separate: hover adds subtle surface feedback to the visible icon; keyboard focus adds a single clear outline. Touch retains an accessible visible alternative.

References: [W3C Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible), [Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance), [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast), [Atlassian focus ring](https://atlassian.design/components/focus-ring/usage), [Archive design foundations](https://github.com/ianmaciel7/exams-app-archive/blob/05a3ebd9dfae12f0346cb9f8e34181b8a4614288/docs/references/ui-ux-research-sources/design-foundations-and-state-transitions-2026-11-25.md). Historical review: native capture `670a2d1` demonstrated the previous bulky nested outline. Subsequent captures were generated; current capture provenance and review status are recorded in current-state.json. All 21 workspace variants remain.

## Current responsive component studies

Desktop labels use one-line ellipsis with full-label discovery by hover/focus; phone drawer labels wrap. The drawer overlays the same question workspace. Width budgets cover `320` (`20` inset, `280` content, `264` drawer), `390` (`20` inset, `350` content, `304` drawer), `768` proposal (`240` sidebar + `24` inset + `480` content + `24` inset), `1024` initial prototype test threshold (`64` rail or `272` sidebar), and `1280` (`272` sidebar, `40` inset, `740` max content). Component studies cover first/middle/last pagination, single-page omission, identical-width (`390`) English/pt-BR workspace geometry, desktop and mobile nonmodal answer-loss warnings (shown only when selected or evaluated answers would be discarded), and feedback below wrapped alternatives. The collapsed rail shows only the provisional app mark at rest and swaps the expand glyph into the exact same slot on desktop hover, keyboard focus, or press. The trigger stays visible on touch and no-hover devices. These are static design specimens, not additional workspace variants or functional validation.

The [active wireframe](docs/releases/v0.1.0/high-fidelity-wireframe/README.md) owns the detailed geometry and review history; [current state](docs/releases/v0.1.0/current-state.json) records capture provenance. High-Fidelity visual approval remains pending.

## Fidelity boundary

The selected layout stays consistent across stages. Approved Mid-Fidelity geometry remains historical and provisional. High-Fidelity studies near-final structural dimensions, overflow and critical responsive states; proposed dimensions are not yet approved. Visual tokens belong to Mockup and operable behavior to Prototype. Follow the evidence-based progression gate in [AGENTS.md](AGENTS.md). Preserve snapshots and keep component studies linked to the owning design question.

## High-Fidelity entry — 2026-11-27

The [proposed Exam App identity study](designs/exam-app-identity/project/README.md) explores a provisional app mark and logo. Owner review is pending. The Mockup stage has not started.

The owner approved Mid-Fidelity. Earlier canvas dimensions above describe that historical baseline, not final constraints. The new structural specimens test a 272-unit sidebar, 64 rail, 40 desktop inset, 20 phone inset, 740 content maximum and 304 phone drawer, with 44-unit target intent. These are proposed structural dimensions, not brand tokens; review at representative widths, refine action and feedback anatomy, and verify native captures before approval. See the active stage record.

## Provisional semantic color audit — 2026-11-27

[Candidate semantic color contract](designs/exam-app-identity/semantic-color-contract.json) tracks reference values, roles, state combinations and unresolved aliases, without approving or changing the palette. `scripts/check-identity-contrast.mjs` checks canonical and mockup token CSS parity, opaque and sRGB mixed-surface ratios, and reports alpha-composited boundaries/backdrops separately. Do not infer app accessibility or visual identity approval from these calculations. The current grayscale High-Fidelity geometry and stage are unchanged. The preparatory issues #21/#22 are closed; #23/#24 track approved identity, rendered validation and interactive acceptance.

## Amber Craft exploration — 2026-11-27

The owner positively reviewed the neutral/amber visual study and requested that it be committed. The standalone study has since been removed. This records a preferred exploratory direction, not final palette or Mockup acceptance. The active High-Fidelity wireframe, canonical tokens, earlier studies and stage gates remain unchanged. Issue #23 owns the remaining visual-system decision; #24 owns interactive accessibility.

## Current exploration and full-system divergence — 2026-11-28

The owner requested preservation of Current (historical study, removed from dev), an expressive cobalt candidate with rounded actions, and identified insufficient differentiation across previous variants. Amber Craft (historical study, removed from dev) remains historical exploration. These are independent visual studies, not final identity approval, native token regeneration, or a stage advance. The canonical release README is generated; study links belong in this design record and the identity study record rather than manually extending generated release output. Issues #23 (Mockup) and #24 (Interactive Prototype) track remaining acceptance; #21/#22 are closed preparatory work.

Separate color-only studies from complete design-system alternatives. For the latter, require a distinct visual thesis, material hierarchy, typography roles and density, control anatomy, shape relationships, borders and elevation, navigation/content composition, state feedback and motion. Differentiate the actual rendered hierarchy and component grouping even when viewed without color; cosmetic token changes on the same silhouette alone do not qualify. Preserve the approved product behavior and active fidelity baseline; do not introduce routes, cards, statistics or navigation mechanisms without justification and review. Compare the same representative content and states at desktop/mobile widths in both themes. Record exact values, side-by-side semantic coverage, measurable geometry, render and interaction evidence, and trade-offs; owner selection remains explicit. 

## Owner-selected neutral question index — 2026-11-29

The owner selected the Arc-style neutral gray question numbering (second recovered example). Adopt the neutral question gutter component direction (historical study, removed from dev) in subsequent visual variants: a discreet number in its own margin, small label above, no decorative circle, border or fill, independent statement alignment, and an inline label and number above the statement on narrow screens. The recovered Arc values are 23px number, weight 500, 10px label, 53px column and 20px gap. The implementation study uses dedicated neutral light/dark roles, not brand-accent colors. Preserve earlier exact studies and active grayscale wireframes; the current palette, wordmark, brandmark, native Mockup integration and remaining stage approval are separate decisions. #23 tracks this partial component selection and remaining review; #24 tracks runtime and accessibility.

## Standalone logo exploration — 2026-11-29

At the owner's request, remove the adjacent plain-text product name and generic icon from the header of the neutral question gutter study (historical study, removed from dev). Use one standalone vector symbol in the expanded header and mobile drawer, retaining an accessible product name. Reuse the existing provisional identity mark geometry, recolored to the current exploratory theme; no new palette or final symbol approval. Keep the collapse/expand control separate when expanded; the collapsed desktop trigger shows the compact mark at rest and the expand glyph on hover/focus, without changing its target. No-hover inputs retain the visible expand glyph. Preserve the approved numbering and wireframes. The previous full horizontal lockup remains historical identity evidence, not the selected header treatment in this study. #23 remains open for final identity and Mockup review.

## Standalone prototype removal — 2026-11-29

At the owner's request, Amber Craft, Current, Neutral Question Gutter and Animated Avatar were deleted from the active dev branch. Earlier descriptions are historical only and do not represent available demos. The native design studies, approved wireframe baseline, release stage and canonical identity assets remain unchanged. Future interactive prototypes require a new explicit decision.

## Index identity revision 2 — 2026-11-29

The owner requested a complete identity redesign. The [native identity](designs/exam-app-identity/project/README.md) now contains the Index proposal: an unboxed geometric mark, raspberry signature pigment, graphite actions, neutral reading surfaces, separate focus and evaluation roles, typography, geometry, spacing, elevation, motion and component state specimens. Companion native visual studies use the revised assets. The old teal direction remains in Git history; the approved grayscale High-Fidelity board, release state and product behavior are unchanged. Identity approval and runtime validation remain open (#23/#24). No standalone prototype was created.
