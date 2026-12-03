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

Persistent shell control (`ExamsUI.SidebarToggle`) that collapses/expands the sidebar on wide screens (`>= 1280px`) and opens/closes the accessible sidebar drawer overlay on compact/tablet widths (`768–1279px`, per `A03`/`D06`). Icon-only `panel-left` button with the accessible name "Sidebar", `aria-expanded`, and a contextual `Tooltip` ("Recolher sidebar" / "Mostrar sidebar").

Preview: `components/SidebarToggle/preview.html`.
