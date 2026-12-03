# BackToTop

`const { BackToTop } = window.ExamsUI;`

~~~jsx
<ExamsUI.BackToTop />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.BackToTop"></x-import>
~~~

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `target?` | `string \| HTMLElement \| React.RefObject<HTMLElement> \| null` |  | Active scroll container: CSS selector (e.g. "#exstage"), HTMLElement, or React ref. Defaults to window. |
| `threshold?` | `number` | `320` | Vertical scroll offset in px before the button becomes visible. |
| `label?` | `string` | `"Voltar ao topo"` | Tooltip (title) and accessible name (aria-label). |
| `className?` | `string` |  |  |
| `onClick?` | `() => void` |  | Optional callback invoked after scrolling to the top. |

## Notes

Discreet floating `ChevronUp` button (`ExamsUI.BackToTop`) anchored to the bottom-right corner of the active question scroll area, inspired by ExamTopics. It lets the reader return to the start of a long paginated question list without interfering with the sidebar, question controls, or overlays.

## Appearance

- Circular icon button using a Lucide `ChevronUp` SVG (18px, stroke `2`, `currentColor`).
- Surface: `--ex-bubble` fill, `--ex-text-2` icon color, `--ex-r-full` radius, no border, and `--ex-shadow-1` (no heavy elevation).
- Size: `40×40px` on desktop (`right: var(--ex-5)`, `bottom: var(--ex-5)`), expanding to `44×44px` on mobile (`<= 900px` or phone preview, `right: var(--ex-4)`, `bottom: calc(var(--ex-4) + env(safe-area-inset-bottom))`).
- Layering: `z-index: 4`, positioned inside the active `.main` reading region so it never overlaps the sidebar, question navigator modal (`z-index: 5`), or `EntityPreview` (`z-index: 30`).

## Visibility rules

| Condition | State |
| --- | --- |
| `scrollTop <= threshold` (default `320px`, including initial load and after returning to top) | Hidden (`opacity: 0`, `pointer-events: none`, `aria-hidden="true"`, `tabIndex={-1}`) |
| `scrollTop > threshold` in the active scroll container | Visible (`opacity: 1`, `pointer-events: auto`, `tabIndex={0}`) |
| Active scroll container switches (e.g. exam view to entity page or page change resetting scroll to `0`) | Re-evaluated automatically; hides immediately at top |

## States & interaction

| State | Visual & motion behavior |
| --- | --- |
| Enter | Fades in and rises 8px (`ex-dur-base` 220ms, `ex-ease-out`) |
| Exit | Fades out and drops 8px (`ex-dur-fast` 120ms, `ex-ease-in`) |
| Hover | Background shifts to `--ex-surface-3`, icon to `--ex-text`, subtle `-2px` lift |
| Pressed (`:active`) | Scales to `0.93` |
| Keyboard focus (`:focus-visible`) | `2px solid var(--ex-focus)` ring with `2px` offset |
| Click | Smoothly scrolls the active target container to `top: 0` (`behavior: "smooth"`) |

## Accessibility & reduced motion

- Exposes both `title="Voltar ao topo"` and `aria-label="Voltar ao topo"` by default (customizable via `label`).
- Removed from tab order (`tabIndex={-1}`, `aria-hidden="true"`) while hidden so keyboard navigation never lands on an invisible control.
- Under `prefers-reduced-motion: reduce` (or `.ex-reduce`), entrance/exit transitions and hover/press transforms are disabled and clicking jumps to `top: 0` with `behavior: "auto"`.

Preview: `components/BackToTop/preview.html`.

Preview: `components/BackToTop/preview.html`.
