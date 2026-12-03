# TabBar

`const { TabBar } = window.ExamsUI;`

~~~jsx
<ExamsUI.TabBar />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.TabBar"></x-import>
~~~

## Declaration

```ts
export type { TabBarProps, TabItemProps, TabOverflowProps, WorkspaceTab } from "../index";
```

## Notes

Reusable tab strip (`ExamsUI.TabBar`, composing `TabItem` and `TabOverflow`) with isolated state per workspace region (`region="main" | "side"`, Spec `R12`, `R14`, `R15`, `R16`). Supports selection, independent tab close (`X`), pin, drag and keyboard (`Alt+←/→`) reordering, moving tabs across regions, and a compact overflow selector on mobile (`<768px`).
