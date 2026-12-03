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


Persistent shell control (`ExamsUI.SidePanelToggle`) that shows or hides the supporting pane. Icon-only `panel-right` button with the accessible name "Painel", `aria-expanded`, and a contextual `Tooltip` ("Recolher painel" / "Mostrar painel"). Rendered by `TopBar` at the end of the main header when `onTogglePane` is given, so it stays visible whether the pane is open or closed; on phone `Dock` opens the pane instead.

Preview: `components/SidePanelToggle/preview.html`.
