# AnswerFeedback

`const { AnswerFeedback } = window.ExamsUI;`

~~~jsx
<ExamsUI.AnswerFeedback />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.AnswerFeedback"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `FeedbackStatus` |  | Post-confirmation outcome state. |
| `title?` | `string` |  | Optional custom heading. |
| `description?` | `string` |  | Optional explanation or provenance message. |
| `officialKey?` | `string` |  | Official answer key letter revealed only after confirmation. |

## Notes


Post-confirmation feedback banner (`ExamsUI.AnswerFeedback`) with `role="status"` and `aria-live="polite"` for WCAG 2.2 AA announcements. Supports `correct`, `incorrect`, `recorded` (no official key), and `annulled`.

Preview: `components/AnswerFeedback/preview.html`.
