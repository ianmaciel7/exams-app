# Component Standards & Craft

These standards guide Stage 2 Design System components. A standard is a target for implementation and review, not proof that every existing component meets it. Component-specific props and events live in each component's README and declaration; see the generated API index in the main README. Product UI labels are in Portuguese; documentation is in English.

## Anatomy and composition

Each control has an interactive target, optional leading icon, text or accessible name, optional trailing icon, and a visible focus indicator. Its state must be available without relying on color alone. Give every component a live preview and document its anatomy, variants, properties, events, keyboard behavior, tokens, and both appropriate and inappropriate uses. Previews are examples; verify the actual composed component in context.

Use a button for an action, a link for navigation, a switch for an immediate on/off setting, and a disclosure for optional content on the same page. Compose existing primitives instead of nesting interactive controls. Do not make a whole card clickable when it contains separate interactive elements.

## Control geometry and visual hierarchy

Use the existing spacing, typography, radius and color tokens from `tokens.json` and the relevant component styles rather than introducing per-instance values. Follow the four-pixel spacing grid and the documented `8 / 12 / 18 / 999` radius family; preserve documented exceptions. Target at least 44 × 44 CSS px on mobile and 36 × 36 CSS px on desktop; these are project targets, not a statement of the WCAG minimum. Do not shrink the hit area to the icon's visible bounds.

Use the existing shadow tokens only when elevation conveys a real layer, such as a floating surface. Use subtle separators for grouping and reserve stronger borders for controls that need them to be identifiable. Avoid turning every value into a badge or every section into a card. Check optical alignment alongside mathematical alignment, including icons with uneven visual weight and controls next to multi-line text.

## Icon contract

Use Lucide-compatible inline SVGs on a `24 × 24` viewBox with `1.75` stroke width and round caps and joins, as specified in the brand guidelines. Standard optical sizes are 16 px inline, 20 px in controls and 24 px in headers. Prefer a shared semantic icon registry when available; each semantic name has one meaning and maps to one shape, without changing the existing `ExamMark` identity. Icons are decorative when adjacent text already names the action: hide them from assistive technology and keep them out of the tab order.

Place a leading icon before the label and a trailing icon after it. Keep one consistent token-based gap between each icon and the text; reserve a stable slot if an icon appears only in a state. Mirror directional meaning when appropriate for the interface direction, without flipping universally recognized marks. A control with only an icon needs an accessible action name on the control itself; a tooltip may supplement but must not replace that name.

Correct: an icon-only button named “Fechar”, with a decorative close icon. Incorrect: a nameless button whose only accessible content is the word “X”. Correct: “Próxima” with a trailing arrow. Incorrect: an arrow whose direction conflicts with the action.

## States and feedback

Define default, hover, pressed, focus-visible and disabled appearances where the control supports them. Hover must not be the only way to discover or operate an action. Use a visible focus indicator with adequate contrast; do not suppress the browser outline without providing an equivalent. A disabled control must not invoke its action; if an unavailable action needs explanation, make that explanation available without requiring focus on a disabled element.

Loading is appropriate only for asynchronous actions: communicate progress with text or an accessible status, prevent duplicate submission where appropriate, and preserve a stable control width. Show errors in text associated with the relevant field and offer a corrective action. Announce results and status changes without relying on color; use the semantic `ex-ok`, `ex-bad`, `ex-info` and `ex-warn` token pairs as appropriate. Keep the previous confirmed answer visible in progress until a retry is confirmed, per the existing pattern.

## Overlays and disclosure

- **Tooltip:** supplementary, non-interactive description for a focused or hovered control. It is not a substitute for the control's accessible name or for essential instructions. Associate its content with the trigger; allow keyboard dismissal and ensure pointer users can move over the content without it disappearing. Provide a touch-accessible alternative where the information matters. Do not place buttons or links inside a tooltip.
- **Popover:** contextual content or controls requested by an explicit action. Match semantics and focus handling to its contents; a modal dialog and a non-modal panel have different contracts. Keep content within the viewport, update placement on scroll and resize, close on Escape where appropriate, and restore focus to the trigger when it remains available. Do not clip content inside a scrolling ancestor.
- **Menu / context menu:** use only for a genuine set of actions requiring menu behavior. Follow the WAI-ARIA menu-button or menu pattern, including the corresponding keyboard interactions. A context menu must have a discoverable keyboard and touch-accessible entry point; never make right-click the sole way to act.
- **Disclosure:** use the existing native `details`/`summary` pattern for support text where it fits. Its state must be exposed, and it must work with Enter and Space. Do not conceal essential instructions or change the original wording of exam content.
- **Avatar:** introduce only after product approval and a real identity use case. Provide a meaningful text fallback; decorative imagery must not invent a mascot or imply an identity.
- **Keyboard shortcut:** show keys as keyboard input using `kbd`; describe the action in text. Avoid intercepting typing or browser/system shortcuts. A shortcut supplements a discoverable control, not its only means of activation.
- **Question-number input:** associate a visible label, enforce whole numbers in the actual exam range, and keep the entered value when validation fails. Show a specific error and avoid changing question until the value is valid. Do not assume that the existence of `min` and `max` alone handles all input paths.

## Review before marking complete

For each component, inspect light and dark themes against their actual adjacent surfaces. Normal text targets at least 4.5:1; the visual information needed to identify an enabled control or focus indicator targets at least 3:1 against adjacent colors. Test keyboard-only operation and focus restoration, touch targets, long Portuguese labels, narrow layouts, 200% text zoom and browser zoom, scrolling and viewport edges, plus `prefers-reduced-motion`. Check that loading, error, disabled and selected states communicate their meaning without color alone. Test with the supported assistive technologies; static checks and a rendered preview alone do not establish accessibility.

Keep each component's README, props declaration, live preview and exported bundle aligned. Run the native artifact check and inspect the generated manifest and API after generation. Record any missing interactive demos or untested behavior as open work rather than claiming completion.

## Official references

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — contrast, keyboard access, focus, target size, reflow and hover/focus content.
- [WAI-ARIA Authoring Practices: Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) — disclosure semantics and keyboard interaction.
- [WAI-ARIA Authoring Practices: Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/) — names and descriptions for controls.
- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) — roles, states, properties and tooltip semantics.
