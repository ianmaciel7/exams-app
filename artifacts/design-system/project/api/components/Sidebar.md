# Sidebar

## Declaration

```ts
export type { SidebarProps } from "../index";
```

## Notes


Navigation sidebar (`ExamsUI.Sidebar`) for selecting an exam: renders the brand header with `ThemeToggle`, section heading, and scrollable list of `ExamRow` items with optional progress line. 280 px wide on wide screens, a 64 px rail from 768 px to 1279 px or when `AppShell` `sidebarCollapsed` is set, and full-width below 768 px inside `AppShell`.

Preview: `components/Sidebar/preview.html`.
