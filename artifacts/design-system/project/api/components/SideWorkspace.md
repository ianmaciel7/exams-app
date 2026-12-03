# SideWorkspace

`const { SideWorkspace } = window.ExamsUI;`

~~~jsx
<ExamsUI.SideWorkspace />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.SideWorkspace"></x-import>
~~~

## Declaration

```ts
export type { SupportingPaneProps as SideWorkspaceProps } from "../index";
```

## Notes

Secondary workspace container (`ExamsUI.SideWorkspace`, evolving `SupportingPane`, Spec `R14`). Holds independent tabs (`ExamPane` context and related entity pages) bound to the active main tab; hiding never closes its tabs.
