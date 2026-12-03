# EntityLink

`const { EntityLink } = window.ExamsUI;`

~~~jsx
<ExamsUI.EntityLink />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.EntityLink"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `onOpen?` | `(trigger: HTMLElement) => void` |  | Opens the entity preview. Without it the value renders as static text, never styled as a link. Receives the trigger element. |
| `inferred?` | `boolean` |  | Classification inferred by the app, not official: dashed underline and a screen-reader note. |
| `expanded?` | `boolean` |  | Reflects whether the preview opened by this link is showing (aria-expanded). |
| `children` | `React.ReactNode` |  |  |

## Notes

Link to a related object (Banca, Órgão, Disciplina, Assunto…). Distinct from static text: ink text with a thin underline, hover and open states tinted with the focus color, `focus-visible` ring, 120ms press feedback. Renders plain static text when no `onOpen` is given, so a value without a destination never looks clickable. `inferred` draws the underline dashed and adds a screen-reader note. Relations are objects, not tags, badges or filters.

Preview: `components/EntityLink/preview.html`.

Preview: `components/EntityLink/preview.html`.
