# AppShell

## Declaration

```ts
export type { AppShellProps } from "../index";
```

## Notes

Application layout shell (`ExamsUI.AppShell`). On wide screens (`>= 1280px`) it has three regions: navigation (`Sidebar`, `280px`), reading, and a supporting pane (`SupportingPane` / `ExamPane`, `320px`), per the Spec. From `1024px` to `1279px` the sidebar is a `64px` rail with the pane inline; from `768px` to `1023px` the pane slides over with a scrim; below `768px` (or when `phone` is true) the reading view slides in over the sidebar and the pane becomes a bottom sheet opened from `Dock`. See `patterns.md` and `tokens.css`.

Props: `sidebar`, `children` (the main region, usually `section.ex-shell-main` with a `TopBar` followed by the page: `PageHeader`, `PageToolbar`, content), `pane`, `paneOpen`, `onPaneClose` (scrim click), `sidebarCollapsed`, `reading`, `phone`, `width`, `height`.

**Shell controls.** `SidebarToggle` and `SidePanelToggle` live in fixed slots at the start and end of the main header (`TopBar` `onToggleSidebar` / `onTogglePane`), so they never move or unmount when a region opens or closes. `sidebarCollapsed` turns the wide sidebar into the rail by choice; it is session-only (not persisted). Hiding a region never resets its content. From `1024px`, where the pane sits inline, it closes from `SidePanelToggle` (its `X` is shown only when the pane is an overlay or sheet), and the `Questões` button is hidden while the pane, which already shows the question grid, is open.

Preview: `components/AppShell/preview.html`.
