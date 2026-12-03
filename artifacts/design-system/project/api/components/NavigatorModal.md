# NavigatorModal

`const { NavigatorModal } = window.ExamsUI;`

~~~jsx
<ExamsUI.NavigatorModal />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.NavigatorModal"></x-import>
~~~

## Declaration

```ts
export type { NavigatorModalProps } from "../index";
```

## Notes


Overlay panel (`ExamsUI.NavigatorModal`) combining `ProgressSummary` and `QuestionNavigator` over the reading stage. Clicking the dimmed backdrop or pressing `Escape` dismisses it via `onClose`.

Preview: `components/NavigatorModal/preview.html`.
