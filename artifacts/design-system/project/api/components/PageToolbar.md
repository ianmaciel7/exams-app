# PageToolbar

`const { PageToolbar } = window.ExamsUI;`

~~~jsx
<ExamsUI.PageToolbar />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.PageToolbar"></x-import>
~~~

## Declaration

```ts
export type { PageToolbarProps } from "../index";
```

## Notes

Page-level toolbar (`ExamsUI.PageToolbar`, `role="toolbar"`) below `PageHeader`: the compact page indicator (`PagerCompact`, when `pageCount > 1` and `onPageChange` is given) and page actions in `children` at the end. It renders nothing when empty. The numbered `Pagination` above and below the question list remains the primary page control (Spec R4); `PagerCompact` is hidden on phone. It never repeats shell controls (sidebar, pane, Correção automática).

Preview: `components/PageToolbar/preview.html`.
