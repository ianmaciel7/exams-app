# EntityTrail

`const { EntityTrail } = window.ExamsUI;`

~~~jsx
<ExamsUI.EntityTrail />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.EntityTrail"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` |  | Accessible name of the group, e.g. "Disciplina, assunto e subassunto". |
| `items` | `EntityRef[]` |  |  |
| `openId?` | `string` |  | Id of the entity whose preview is open. |
| `onOpen?` | `(item: EntityRef, trigger: HTMLElement) => void` |  |  |

## Notes

One compact row of related-object links separated by `›` (hierarchy, e.g. Disciplina › Assunto › Subassunto) or `·` (siblings, e.g. Banca · Órgão). Wraps on narrow screens; separators are `aria-hidden`; the row is a named group. Use two rows per question: exam context, then classification.

Preview: `components/EntityTrail/preview.html`.

Preview: `components/EntityTrail/preview.html`.
