# Screen Inventory — v0.1.0

Current stage: High-Fidelity Wireframe — in progress; structural specification and visual review pending.

One workspace, not separate destinations. Main region contains a scrolling question list, left-aligned Answer/result, and end-of-list pagination. The Ghost control is available across states; the collapsed desktop trigger keeps a fixed target, shows the provisional app mark at rest and reveals the expand action on hover or keyboard focus. External component specimens are not additional variants. Desktop labels use one-line ellipsis with full-label discovery by hover/focus; phone drawer labels wrap. The drawer overlays the same question workspace. Phone component studies cover first/middle/last pagination, identical English/pt-BR workspace geometry, and feedback below wrapped alternatives. The collapsed rail shows a provisional app mark at rest and reveals the expand action on desktop hover or keyboard focus. The trigger stays visible on touch and no-hover devices. These are static design specimens, not additional workspace variants or functional validation.

| # | Native state ID | Review category |
| --- | --- | --- |
| 1 | `top` | Core — unanswered |
| 2 | `end` | Core — first page footer |
| 3 | `selected` | Core — before submission |
| 4 | `correct` | Core — correct and locked |
| 5 | `wrong` | Core — incorrect and locked |
| 6 | `loading` | Question lifecycle — loading |
| 7 | `empty` | Question lifecycle — empty list |
| 8 | `failure` | Question lifecycle — Retry |
| 9 | `narrow` | Responsive study — expanded |
| 10 | `hover` | Interaction study — hover |
| 11 | `focus` | Interaction study — focus |
| 12 | `submitting` | Core — submission pending |
| 13 | `submit-failure` | Core — submission recovery |
| 14 | `no-items` | Core — empty competition list |
| 15 | `collapsed` | Responsive study — collapsed |
| 16 | `long-content` | Content stress test |
| 17 | `page-middle` | Pagination — middle |
| 18 | `page-last` | Pagination — last |
| 19 | `mobile` | Responsive study — closed and open overlay drawer |
| 20 | `sidebar-loading` | Navigation lifecycle — loading study |
| 21 | `sidebar-failure` | Navigation lifecycle — error and manual Retry |

## Boundaries

Automatically select the first available competition on entry. Browse ten questions per page; when there is more than one page, pagination follows the last question and resets scroll to the top. Select one option and explicitly submit with Answer. Correct and incorrect feedback identifies the correct choice and, when wrong, the user's choice. A confirmed answer is read-only on the current page. Changing page or competition, or closing the application, discards responses. Hide pagination when the list fits on one page. Show a nonmodal warning near page and competition navigation only when selected or evaluated answers would be discarded. On submission failure keep the choice and allow another submission; prevent duplicates while pending. Retry reloads a failed question list. A Ghost sidebar trigger is available across workspace states. The collapsed rail shows a provisional Exam App mark at rest. On hover-capable desktop, reveal the expand action on hover or keyboard focus while keeping its target fixed. Reserve the expanded header for the future Exam App logo. Final identity remains pending. Keep the control visible on touch and no-hover devices. The phone drawer open and close controls occupy the same position. Provide a localized accessible action name and expose expanded state. Use a desktop hover and focus tooltip as supplementary help. Hover adds subtle surface feedback and keyboard focus adds a visible outline without moving the layout. Explicit activation opens or closes navigation. Collapse/expand preserves current page, selection, scroll context and answers. Questions follow original exam order. If no competitions are available, show an empty-state message without an action button. On phones, navigation opens as a drawer over the question content rather than shifting it. If competition-list loading fails, show an error and manual Retry. If an answer outcome cannot be confirmed, retain the selected option and permit a safe retry without duplicate evaluation. Support the application interface in Brazilian Portuguese and English.

The six owner decisions are resolved. Exact responsive breakpoint, competition-list data source, safe-retry implementation and locale detection/English fallback verification require technical design and prototype validation. Exam-content translation is not implied. The navigation loading treatment remains a visual study. High-Fidelity structural and visual review, runtime, usability and accessibility validation remain pending.

[Current state](../current-state.json) · [Mid-Fidelity](../10-mid-fidelity-wireframe/README.md)

Historical decisions, source links and prior geometry are preserved in the [pre-reconciliation revision](https://github.com/ianmaciel7/exams-app/tree/165f554320d9077545296c0e252189bb5d0f22e6/docs/releases/v0.1.0). They are not current requirements.

## Responsive navigation decision

When the available width cannot accommodate the expanded sidebar and readable questions side by side, navigation opens as a modal overlay. Place the phone drawer open and close controls in the same position. Give the drawer an accessible name; move keyboard focus inside on open and contain it while open. Escape and a visible close control dismiss it and return focus to the trigger. Selecting a competition closes the drawer, restores focus to the trigger and announces the selected competition. Dismissing without selecting preserves the current question context.

Start prototype testing at 1024 CSS px. Determine the final breakpoint by testing available width, zoom and long labels. Verify keyboard focus and screen reader announcements in the working prototype.
