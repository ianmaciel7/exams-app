# AppSpaceHeader

`const { AppSpaceHeader } = window.ExamsUI;`

~~~jsx
<ExamsUI.AppSpaceHeader />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.AppSpaceHeader"></x-import>
~~~

## Declaration

```ts
export type { AppSpaceHeaderProps } from "../index";
```

## Notes

Main workspace header (`ExamsUI.AppSpaceHeader`), built on `RegionHeader` (`56px`). Places `SidebarToggle` and per-tab `HistoryNav` (`Back`/`Forward`, `R13`, `D04`) at `start`, `TabBar` (`R12`) in the middle, and domain `actions`, `FocusModeToggle` (`R18`), and re-anchored `SidePanelToggle` (when the side pane is closed, `A04`) at `end`.
