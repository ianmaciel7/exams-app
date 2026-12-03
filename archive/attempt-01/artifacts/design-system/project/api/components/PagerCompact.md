# PagerCompact

`const { PagerCompact } = window.ExamsUI;`

~~~jsx
<ExamsUI.PagerCompact />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.PagerCompact"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `page` | `number` |  |  |
| `pageCount` | `number` |  |  |
| `onChange?` | `(page: number) => void` |  |  |
| `label?` | `string` |  |  |

## Notes

Compact previous/next pager with page counter, used in `PageToolbar` (below `PageHeader`).

Preview: `components/PagerCompact/preview.html`.
