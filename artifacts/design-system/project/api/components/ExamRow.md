# ExamRow

`const { ExamRow } = window.ExamsUI;`

~~~jsx
<ExamsUI.ExamRow />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ExamRow"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` |  |  |
| `meta?` | `string` |  |  |
| `shape?` | `ExamShape` |  |  |
| `color?` | `string` |  |  |
| `selected?` | `boolean` |  |  |
| `onClick?` | `() => void` |  |  |

## Notes

Sidebar row for one exam: character avatar, title and a one-line meta.
Provide `title`, `meta`, an avatar `shape` (default `dot`: a simple round character; `blob`, `drop`, `cloud` and `square` are alternates) and `color`. Selected rows use `ex-surface-3` and `aria-pressed`. Eyes blink every 5s; hover rotates the avatar 4°. Use one distinct color per exam.
Avatars idle-bob, blink, pop on selection and can follow the pointer with `ExamsUI.lookAt()`.

Preview: `components/ExamRow/preview.html`.
