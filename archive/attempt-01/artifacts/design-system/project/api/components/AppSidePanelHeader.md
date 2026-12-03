# AppSidePanelHeader

`const { AppSidePanelHeader } = window.ExamsUI;`

~~~jsx
<ExamsUI.AppSidePanelHeader />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.AppSidePanelHeader"></x-import>
~~~

## Declaration

```ts
export type { AppSidePanelHeaderProps } from "../index";
```

## Notes

Secondary workspace header (`ExamsUI.AppSidePanelHeader`), built on `RegionHeader` (`56px`), aligned with `AppSpaceHeader`. Hosts optional `HistoryNav` (`start`), `TabBar` (`R14`) or contextual title (`mid`), and `SidePanelToggle` on desktop inline (`A04`) or dismiss `X` on overlay/sheet (`end`).
