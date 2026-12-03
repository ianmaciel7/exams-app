# SidePanelToggle

`const { SidePanelToggle } = window.ExamsUI;`

~~~jsx
<ExamsUI.SidePanelToggle />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.SidePanelToggle"></x-import>
~~~

## Declaration

```ts
export type { ShellToggleProps as SidePanelToggleProps } from "../index";
```

## Notes

Persistent shell control (`ExamsUI.SidePanelToggle`) anchored at the top-right edge of the workspace (`AppSidePanelHeader` when the inline pane is open on desktop; re-anchored at the end of `AppSpaceHeader` when closed, per `A04`). Shows or hides `SideWorkspace` without closing its tabs (`R14`). Icon-only `panel-right` button with accessible name "Painel", `aria-expanded`, and contextual `Tooltip` ("Recolher painel" / "Mostrar painel"). On phone `Dock` opens the bottom sheet instead.

Preview: `components/SidePanelToggle/preview.html`.
