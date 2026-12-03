# PageHeader

`const { PageHeader } = window.ExamsUI;`

~~~jsx
<ExamsUI.PageHeader />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.PageHeader"></x-import>
~~~

## Declaration

```ts
export type { PageHeaderProps } from "../index";
```

## Notes

Page title block (`ExamsUI.PageHeader`) at the top of the page content: optional `ExamMark`, the page `h1` (`title`) and a `subtitle` line, plus optional `children` (e.g. metadata). It scrolls with the page. The region header (`TopBar`) holds only controls, so the title is never repeated there. Entity pages keep using `EntityHeader`.

Preview: `components/PageHeader/preview.html`.
