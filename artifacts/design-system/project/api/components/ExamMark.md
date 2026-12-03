# ExamMark

`const { ExamMark } = window.ExamsUI;`

~~~jsx
<ExamsUI.ExamMark />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ExamMark"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color?` | `string` | `"var(--ex-violet)"` | Color for the flat exam sheet. |
| `size?` | `number` | `40` | Width and height in pixels. |
| `className?` | `string` |  |  |

## Notes


A decorative flat sheet with a folded corner and legible item lines representing an exam. Its gentle idle sway and response to hover, keyboard focus, and press give it a quiet personality; reduced motion stops the animation and transitions. Use alongside the exam title: color and motion do not convey identity alone.

```jsx
const { ExamMark } = window.ExamsUI;
<ExamMark color="var(--ex-violet)" size={40} />
```

Preview: `components/ExamMark/preview.html`.
