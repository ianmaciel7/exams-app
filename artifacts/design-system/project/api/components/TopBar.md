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


Main region header (`ExamsUI.TopBar`), `56px` high and aligned with the `SupportingPane` header. Left to right: `SidebarToggle` slot (`onToggleSidebar`, wide screens only), back `Button` (phone and entity pages), optional `ExamMark`, truncated `title` and `subtitle`, the single `Switch` for Correção automática (`Auto` on mobile), the `Questões` navigator toggle (hidden from `1024px` while the inline pane is open), `children`, then the `SidePanelToggle` slot (`onTogglePane`, hidden on phone where `Dock` opens the sheet). Page pagination is not part of the header: use `Pagination` above and below the question list.

Preview: `components/TopBar/preview.html`.
