# TopBar

`const { TopBar } = window.ExamsUI;`

~~~jsx
<ExamsUI.TopBar />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.TopBar"></x-import>
~~~

## Declaration

```ts
export type { TopBarProps } from "../index";
```

## Notes


Reading and entity page top bar (`ExamsUI.TopBar`). Composes the back `Button`, optional `ExamMark`, truncated `title` and `subtitle`, `Switch` for Correção automática, and the optional `Questões` navigator toggle `Button`. Wraps the title below controls under 900 px so long exam names remain legible on phones.

Preview: `components/TopBar/preview.html`.
