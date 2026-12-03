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

Main region header (`ExamsUI.TopBar`), a `RegionHeader` composition aligned with the `SupportingPane` header. Start: `SidebarToggle` (`onToggleSidebar`, wide screens only) and the back `Button` (phone and entity pages). Middle: `children` (reserved for region content such as future tabs). End: the single `Switch` for Correção automática (`Auto` on mobile), the `Questões` navigator toggle (hidden from `1024px` while the inline pane is open), then `SidePanelToggle` (`onTogglePane`, hidden on phone where `Dock` opens the sheet). It holds controls only: the page title lives in `PageHeader` and the compact page indicator in `PageToolbar`.

Preview: `components/TopBar/preview.html`.
