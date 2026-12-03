# Icon

A decorative inline SVG from the shared semantic icon registry. Geometry follows Lucide (ISC license): `24 × 24` viewBox, `1.75` stroke width, round caps and joins, `currentColor`.

Each semantic name has one meaning and one shape: `close`, `chevron-up`, `chevron-down`, `chevron-left`, `chevron-right`, `arrow-up`, `arrow-left`, `arrow-right`, `check`, `search`, `info`, `menu`, `external-link`. `ExamsUI.ICON_NAMES` lists them. An unknown name renders nothing. Add a name only for a real use case, and never reuse one shape for two meanings. Identity marks (`ExamMark`, `ThemeToggle`) stay outside the registry.

Icons are always `aria-hidden` and never focusable: the accessible name belongs to the control (`Button` text or `IconButton` `label`). Optical sizes: 16 px inline, 20 px in controls, 24 px in headers.

Correct: `Button` “Próxima” with `trailingIcon="arrow-right"`. Incorrect: an `Icon` alone used as a clickable element, or `arrow-left` on a forward action.

Uses `currentColor`, so it inherits `ex-text` / `ex-text-2` from its context.
