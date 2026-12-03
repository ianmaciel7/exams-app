# TopBar

`const { TopBar } = window.ExamsUI;`

~~~jsx
<ExamsUI.TopBar />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.TopBar"></x-import>
~~~

## Declaration

```ts
export type { TopBarProps } from "../index";
```

## Notes

Legacy-compatible main region header (`ExamsUI.TopBar`), built on `RegionHeader`. Prefer `AppSpaceHeader` for tabbed workspace layouts (`R12–R18`). Structural shell controls (`SidebarToggle`, `HistoryNav`, `FocusModeToggle`, `SidePanelToggle`) are decoupled from domain actions (pass domain controls via `actions`). Per decision `D01`, `Correção automática` belongs in `ExamPane` (the `autoCheck` prop on `TopBar` is deprecated).

Preview: `components/TopBar/preview.html`.
