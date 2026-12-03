# Question

`const { Question } = window.ExamsUI;`

~~~jsx
<ExamsUI.Question />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.Question"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `id?` | `string` |  | DOM id (used by the navigator to scroll to the exact question). |
| `number` | `number \| string` |  | Official question number as printed in the exam. |
| `position?` | `string` |  | Position indicator (e.g. "14 / 70"). |
| `subject?` | `string` |  |  |
| `accentColor?` | `string` |  |  |
| `status?` | `{ tone: "neutral" \| "correct" \| "incorrect" \| "info" \| "warning" \| "accent"; label: string; icon?: React.ReactNode }` |  |  |
| `trails?` | `{ label: string; items: import("../EntityTrail/EntityTrail").EntityRef[] }[]` |  | Related-object trails (exam context; discipline › topic › subtopic) rendered by QuestionHeader as links with previews. When present, `topic`, `meta` and `uid` are not shown. |
| `resolveEntity?` | `(id: string) => import("../EntityPreview/EntityPreview").EntityPreviewModel \| null` |  | Preview model for an entity id, or null when there is no destination. |
| `topic?` | `string` |  |  |
| `meta?` | `string` |  |  |
| `uid?` | `string` |  | Stable question id (legacy display; the technical id is not shown with `trails`). |
| `support?` | `{ text: string; images?: string[] } \| null` |  | Base text and its images, expanded by default. |
| `text` | `string` |  |  |
| `images?` | `string[]` |  |  |
| `tables?` | `QuestionTable[]` |  |  |
| `annulled?` | `boolean` |  |  |
| `options` | `QuestionOption[]` |  |  |
| `onPick?` | `(key: string) => void` |  |  |
| `onEliminate?` | `(key: string) => void` |  | Scissors and right-click elimination/restoration. |
| `canRespond?` | `boolean` |  |  |
| `respondDisabled?` | `boolean` |  |  |
| `onRespond?` | `() => void` |  |  |
| `canRedo?` | `boolean` |  |  |
| `onRedo?` | `() => void` |  |  |
| `statsOpen?` | `boolean` |  |  |
| `onToggleStats?` | `() => void` |  |  |
| `stats?` | `{ k: string; v: string }[]` |  |  |
| `feedback?` | `QuestionFeedback \| null` |  |  |
| `focused?` | `boolean` |  | Marks the question that receives keyboard shortcuts. |
| `onFocusQuestion?` | `() => void` |  |  |

## Notes

One official question, the only component that renders a question. Every question of every exam is an instance of it, fed by the real exam data; there is no page, file or component for an individual question.

It composes `QuestionHeader`, `Badge`, `Option` (with the elimination scissors), `AnnulledNotice`, `Button` and `AnswerFeedback`. It owns no state: the screen passes `options[].state`, `statsOpen`, `feedback` and the handlers, so every question keeps its own selection, elimination, confirmation and attempts.

| Region | Content |
| --- | --- |
| Header | Official number, position, subject and status |
| Metadata | Two trails of related-object links with previews (see `QuestionHeader`); the technical question id is not shown |
| Content | Base text (expanded `<details>`), statement, images and tables exactly as in the exam |
| Options | `Option` with the scissors at the left (hover, focus, touch) |
| Actions | Estatísticas, Refazer, Responder |
| Feedback | `AnswerFeedback` after confirmation; never before |
| Statistics | Collapsed until clicked; real personal data only |

Layout is content-first: no card background or large radius, a hairline between questions and `--ex-6` vertical padding. `focused` draws a 2px ink bar at the left (opacity transition, `ex-dur-base`) to show which question receives A–E and Enter.

Motion: statistics open with a `grid-template-rows` 0fr to 1fr reveal plus fade and 4px slide (`ex-dur-base`, `ex-ease-out`); the feedback banner rises with `ex-rise`; options use their own pop, shake and strike transitions. Reduced motion removes all of it.

Preview: `components/Question/preview.html`.

Preview: `components/Question/preview.html`.
