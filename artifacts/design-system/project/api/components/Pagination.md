# Pagination

`const { Pagination } = window.ExamsUI;`

~~~jsx
<ExamsUI.Pagination />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Pagination"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `page` | `number` |  | Current page, 1-based. |
| `pageCount` | `number` |  |  |
| `onChange?` | `(page: number) => void` |  |  |
| `summary?` | `string` |  | Optional line above the controls (e.g. "Página 2 de 7 · Questões 11–20 de 70"). |
| `label?` | `string` |  | Accessible name of the nav landmark. |

## Notes

ExamTopics-style numbered pagination for the question list: Anterior, page numbers and Próxima. Up to 7 pages show every number; beyond that it shows the first, last and the pages around the current one with an ellipsis.

The current page is an ink pill with `aria-current="page"`; the arrows disable at the ends. Under 520px the Anterior/Próxima words hide and only the arrows remain. Place one at the top and one at the bottom of the list. Changing page scrolls to the top and plays `.ex-page-in` on the list (`ex-dur-slow`, `ex-ease-out`).

Preview: `components/Pagination/preview.html`.

Preview: `components/Pagination/preview.html`.
