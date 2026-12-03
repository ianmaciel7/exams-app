# ResizeHandle

`const { ResizeHandle } = window.ExamsUI;`

~~~jsx
<ExamsUI.ResizeHandle />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ResizeHandle"></x-import>
~~~

## Declaration

```ts
export type { ResizeHandleProps } from "../index";
```

## Notes

Accessible vertical region separator (`ExamsUI.ResizeHandle`, `role="separator"`, Spec `R17`) for resizing `LeftSidebar` (`200–360px`) and `SideWorkspace` (`260–480px`). Supports pointer drag, keyboard (`ArrowLeft`/`ArrowRight`, `Home`/`End`), min/max clamping, and `Escape` cancellation restoring the initial width.
