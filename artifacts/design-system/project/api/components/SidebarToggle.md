# SidebarToggle

`const { SidebarToggle } = window.ExamsUI;`

~~~jsx
<ExamsUI.SidebarToggle />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.SidebarToggle"></x-import>
~~~

## Declaration

```ts
export type { ShellToggleProps as SidebarToggleProps } from "../index";
```

## Notes


Persistent shell control (`ExamsUI.SidebarToggle`) that collapses the wide sidebar to the rail and expands it again. Icon-only `panel-left` button with the accessible name "Sidebar", `aria-expanded`, and a contextual `Tooltip` ("Recolher sidebar" / "Mostrar sidebar"). Rendered by `TopBar` in a fixed slot when `onToggleSidebar` is given; not applicable below `1280px`, where the layout decides the sidebar.

Preview: `components/SidebarToggle/preview.html`.
