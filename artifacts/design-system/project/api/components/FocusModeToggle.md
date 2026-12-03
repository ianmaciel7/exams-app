# FocusModeToggle

`const { FocusModeToggle } = window.ExamsUI;`

~~~jsx
<ExamsUI.FocusModeToggle />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.FocusModeToggle"></x-import>
~~~

## Declaration

```ts
export type { FocusModeToggleProps } from "../index";
```

## Notes

Shell control (`ExamsUI.FocusModeToggle`, Spec `R18`) that toggles Focus Mode (`Maximize2`/`Minimize2`), hiding sidebar and side workspace without losing state and restoring the previous visibility snapshot on exit.
