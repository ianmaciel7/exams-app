# Sidebar

## Declaration

```ts
export type { SidebarProps } from "../index";
```

## Notes

Navigation sidebar (`ExamsUI.Sidebar`) for selecting an exam: renders the brand header, section heading, scrollable list of `ExamRow` items with optional progress line, and footer with `ThemeToggle` (`.ex-side-foot`). 280 px wide on wide screens (resizable 200–360 px per R17), a 64 px rail from 768 px to 1279 px or when `AppShell` `sidebarCollapsed` is set (with peek on hover/focus and accessible drawer toggle below 1280 px per D06), and full-width below 768 px inside `AppShell`.

Preview: `components/Sidebar/preview.html`.
