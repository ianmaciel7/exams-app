# Question

`const { Question } = window.ExamsUI;`

~~~html
<x-import component-from-global-scope="ExamsUI.Question"></x-import>
~~~

## Props

| Prop | Type | Description |
|---|---|---|
| `id?` | `string` | DOM id the navigator scrolls to. |
| `number` | `number \| string` | Official question number. |
| `position?` | `string` | e.g. "14 / 70". |
| `subject?`, `accentColor?`, `status?` | | Header pills. |
| `trails?`, `resolveEntity?` | see QuestionHeader | Related-object links (exam context; discipline › topic › subtopic) with previews. |
| `topic?`, `meta?`, `uid?` | `string` | Deprecated string metadata, shown only without `trails`. |
| `support?` | `{ text; images? } \| null` | Base text, expanded by default. |
| `text`, `images?`, `tables?` | | Statement content, word for word. |
| `annulled?` | `boolean` | Shows the annulled notice; options are locked. |
| `options` | `{ key; text; image?; state?; disabled? }[]` | Alternatives rendered with `Option`. |
| `onPick?`, `onEliminate?` | `(key) => void` | Select and scissors/right-click elimination. |
| `canRespond?`, `respondDisabled?`, `onRespond?` | | Responder button. |
| `canRedo?`, `onRedo?` | | Refazer button. |
| `statsOpen?`, `onToggleStats?`, `stats?` | | Collapsible statistics (real data only). |
| `feedback?` | `{ status; description? } \| null` | Correction banner, shown only after confirmation. |
| `focused?`, `onFocusQuestion?` | | Keyboard-shortcut target (ink bar at the left). |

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
