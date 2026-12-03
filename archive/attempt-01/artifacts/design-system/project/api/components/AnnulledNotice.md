# AnnulledNotice

`const { AnnulledNotice } = window.ExamsUI;`

~~~jsx
<ExamsUI.AnnulledNotice />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.AnnulledNotice"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children?` | `React.ReactNode` | `"Questão anulada — exibida como na prova original, sem gabarito."` | Custom notice text. |

## Notes

Notice for annulled questions (DATAPREV Q58). Shown instead of an answer key; the question text and alternatives stay as in the original. Warm orange on cream, never red.

Preview: `components/AnnulledNotice/preview.html`.
