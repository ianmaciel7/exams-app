# RegionHeader

`const { RegionHeader } = window.ExamsUI;`

~~~jsx
<ExamsUI.RegionHeader />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.RegionHeader"></x-import>
~~~

## Declaration

```ts
export type { RegionHeaderProps } from "../index";
```

## Notes

Shared region header (`ExamsUI.RegionHeader`): one `56px` bar with `start`, middle (`children`) and `end` slots and a bottom hairline, so the main region and the supporting pane headers stay aligned. `TopBar` is the main-region composition (shell controls at the ends); `SupportingPane` uses it with `as="div"` for its back button, title and close button. The middle slot is where region content goes (today a title in the pane; reserved for future tabs, which need a Spec change). On phone the pane sheet header is `48px`.

Preview: `components/RegionHeader/preview.html`.
