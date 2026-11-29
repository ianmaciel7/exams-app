# Exam App — Index / identity revision 2

Practice questions in focus.

**Status:** proposed, not approved. This replaces the previous teal exploration in the native identity and companion visual studies for owner review. The approved grayscale wireframes and stage remain unchanged. Historical baseline: [e3b05dd](https://github.com/ianmaciel7/exams-app/tree/e3b05dda1cf7de0103757df1daeb8488f732cb03/designs/exam-app-identity).

## Brand idea
An editorial index for concentrated practice: precision, calm, progress by answering. The symbol combines a reading margin, a square index and a cut response corner; no badge tile or mascot. Raspberry is a signature pigment, used on the mark and selective editorial details, never as the main action or failure color. Graphite actions, a separate blue focus cue, neutral surfaces and distinct evaluation/technical-failure roles keep question reading primary.

## Visual grammar
IBM Plex Sans for reading and controls; IBM Plex Mono for neutral question numbers and tabular metadata only. Font files are not bundled; fallback and actual browser font loading need review. Flush canvas/rail seams, 4 px controls, 8 px overlays, zero ambient card shadows. Only floating overlays receive elevation. Scale from 4 to 48 px, 44 px target intent, 53 px question index column and 20 px gap; mobile uses an inline index. Preserve the existing wireframe width, content and order. Use 20 px outline icons with consistent 1.6 px strokes, explicit names for icon-only controls, no decorative icon tiles.

## State contract
Primary action fills: brand, action-hover, action-pressed; disabled and pending use dedicated neutral roles and disabled/busy semantics. Keyboard focus has a distinct hue and a 3 px clear gap. Selection combines tint with an explicit radio or current-page cue. Correct, incorrect and technical failure use distinct text and indicators; never rely on color alone. Retry preserves selected answer. Loading maintains geometry; empty and error states remain explicit. Drawer/scrim, popovers, tooltip, hover, pressed and boundaries have separate roles. Reduced motion disables decorative transitions. Feedback is immediate; transitions are 100 ms for color/opacity and 180 ms for overlay movement only.

## Review and governance
The numerical contrast gate checks semantic pairs; it is not a rendered or assistive-technology compliance claim. Native component specimens demonstrate color, typography, control and feedback anatomy; they are not standalone prototypes. Native workspace/motion studies are visual explorations, not application runtime. The original comparison overlays remain historical isolated color comparisons. Review logo at 16/24/28 px, typography rendering, all nine artboards, keyboard, touch, reflow, forced colors, reduced motion, localization, actual long questions and safe retry before approval. Owner approval required; no automatic move from High-Fidelity to Mockup. Issues #23 and #24 retain their acceptance gates.

<!-- open-artifact:usage (generated, do not edit) -->
## Consuming this system (generated — do not edit)

Load `tokens.css`; themes are `light` and `dark` via `data-theme`. See `api/tokens.md`, `api/assets.md` and `api/README.md`.
<!-- /open-artifact:usage -->
