# AppShell

## Declaration

```ts
export type { AppShellProps } from "../index";
```

## Notes

Application layout shell (`ExamsUI.AppShell`) implementing the Adaptive Sidebar-First Tabbed Workspace (Spec v0.3.0 `R12–R18`, `D01–D06`). On wide screens (`>= 1280px`) it has three regions: navigation (`Sidebar`, default `280px`, resizable `200–360px`), main workspace (`AppSpaceHeader` + reading stage), and `SideWorkspace` (`SupportingPane` / `ExamPane`, default `320px`, resizable `260–480px`). From `1024px` to `1279px` the sidebar stays a `64px` rail with an accessible drawer toggle and inline side workspace; from `768px` to `1023px` the side workspace slides over with a scrim; below `768px` (or `phone`) it uses single-column navigation and a bottom sheet opened from `Dock`.

Props: `sidebar`, `children`, `pane`, `paneOpen`, `onPaneClose`, `sidebarCollapsed`, `sidebarPeek`, `onSidebarPeekEnter`, `onSidebarPeekLeave`, `onSidebarPin`, `sidebarDrawerOpen`, `onSidebarDrawerClose`, `leftWidth`, `rightWidth`, `leftResizeHandle`, `rightResizeHandle`, `focusMode`, `onExitFocus`, `reading`, `phone`, `width`, `height`.

**Workspace controller:** `ExamsUI.createWorkspaceState`, `ExamsUI.workspaceReducer`, `ExamsUI.serializeWorkspaceState`, and `ExamsUI.restoreWorkspaceState` provide the shared state machine for tabs (`R12`, `R14`), per-tab history (`R13`), global deduplication (`D02`), atomic tab moves (`R15`, `D03`), pin/reorder (`R16`), resize/peek (`R17`), and focus mode (`R18`).

Preview: `components/AppShell/preview.html`.
