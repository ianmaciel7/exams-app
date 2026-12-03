# Motion

> **Status: Stage 2 active specification (pending final visual approval).** Built from `tokens.json`, `components/bundle.css`, and kept as a Design System section (no separate Motion artifact; the old film is archived under `docs/references/design/grok-bot-character/motion-film/`). Technical alignment here does not constitute final visual approval.

Each pattern below has a live, interactive demo in the **Motion** group of the Components view, with reusable code and behavior notes in that component's README. All values come from `tokens.json` (`duration`, `easing`) and the utilities in `components/bundle.css`.

| Pattern | Demo (component) | What it shows |
| --- | --- | --- |
| Motion Principles | `MotionPrinciples` | Four principles, each with a tiny working example |
| Motion Tokens | `MotionTokens` | Every duration and easing token, playable |
| Duration, Easing, Spring Physics | `EasingSpring` | Token easings plus a real spring simulation with curve |
| Microinteractions | `Microinteractions` | Row, option and button feedback |
| Component Transitions | `ComponentTransitions` | Page change, list load, mobile sheet |
| Reduced Motion and accessibility | `ReducedMotion` | Simulated and real reduced motion, with rules |

## Principles

1. **Calm.** Only `transform` and `opacity` animate; nothing moves while someone reads.
2. **Confirm, never block.** Functional feedback (state changes) is at most 220ms. Decorative celebration (pop 380ms, shake 240ms) never blocks input or navigation, and navigation is never delayed by an animation.
3. **Decoration stays small.** Personality is limited to small moments (pop, shake); the chrome stays quiet. The animated character was retired to `docs/references/design/grok-bot-character/`.
4. **Always optional.** Every pattern has a reduced-motion fallback; state never depends on motion alone.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ex-dur-instant` | 80ms | Color and opacity feedback |
| `--ex-dur-fast` | 120ms | Press, hover nudge |
| `--ex-dur-base` | 220ms | Row, option, question transitions |
| `--ex-dur-slow` | 380ms | List load, pop |
| `--ex-dur-morph` | 480ms | Shape morph |
| `--ex-ease-out` | `cubic-bezier(.22,1,.36,1)` | Default: entering and settling |
| `--ex-ease-in` | `cubic-bezier(.64,0,.78,0)` | Leaving |
| `--ex-ease-in-out` | `cubic-bezier(.65,0,.35,1)` | Moving between resting places |
| `--ex-ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | Playful overshoot (pop) |
| `--ex-ease-spring-soft` | CSS `linear()` spring | Spring settle, stiffness 170, damping 14 |

## Duration, easing and spring physics

Pick duration by distance and importance, not by habit: 80–120ms for state feedback, 220ms for content changes, 380–480ms for entrances and morphs. Enter with `ease-out`, leave with `ease-in`, move with `ease-in-out`. Use the spring only for playful character moments.

Spring physics (mass `m`, stiffness `k`, damping `c`) integrates `a = (−k(x−1) − c·v)/m`. The damping ratio is `c / (2√(k·m))`: below 1 the value overshoots and settles; at 1 or above it does not overshoot. The default (170, 14, 1) has ratio 0.54.

```js
// Reusable spring simulation: returns positions from 0 toward 1.
function spring(k = 170, c = 14, m = 1, seconds = 1.2, dt = 1 / 120) {
  let x = 0, v = 0; const out = [];
  for (let t = 0; t <= seconds; t += dt) { v += ((-k * (x - 1) - c * v) / m) * dt; x += v * dt; out.push(x); }
  return out;
}
```

## Microinteractions

| Element | Trigger | Effect | Timing |
| --- | --- | --- | --- |
| Exam row | Hover | Background to `ex-surface-3` | 220ms |
| Exam row, button | Press | Scale to .97 | 120ms, ease-out |
| Option | Hover | 2px nudge | 120ms |
| Option | Select | Bubble turns black, text white | 220ms |

## Icon motion

> **Status: visually approved by Ian on 2026-12-03** (PR #142, merge `10fb8fab`). The rest of this document is still pending final visual approval.

Inspired by the archived Grok Bot reference (springs, a blink, one personality per shape), but interaction-triggered only: no idle loops in the chrome. Triggered by hover (pointer devices) or `focus-visible` of the parent control, reversing on leave; skipped on disabled controls; none under reduced motion.

| Icon | Motion | Timing |
| --- | --- | --- |
| `arrow-left` / `arrow-right` | Nudge 2px in its own direction (also on keyboard focus) | 220ms, ease-out |
| `arrow-up` | Rise 2px | 220ms, ease-out |
| `chevron-*` | Nudge 2px in its direction; with `aria-expanded=true`, `chevron-down`/`chevron-up` flip 180° | 120ms, ease-out |
| `close` | Rotate 90° | 220ms, spring |
| `check` | Scale to 1.15 | 220ms, spring |
| `search` | Lens tilts −14° and grows 6% | 220ms, spring |
| `info` / `alert` | The dot blinks (scaleY to .1 at 45%, the reference blink recipe) | 220ms, ease-in-out |
| `menu` | Lines shorten from the left in a 40ms stagger (top .6, bottom .8) | 220ms, ease-out |
| `external-link` | Only the arrow moves 2px up and right | 220ms, ease-out |
| `panel-left` / `panel-right` | Divider slides 3px toward the panel edge it opens (right for `panel-left`, left for `panel-right`); stays there while the panel is open (`aria-expanded=true` or `aria-pressed=true`) | 220ms, ease-out |
| Feedback icon | On appearance: `check` pops (correct), `close` shakes (incorrect), the `info`/`alert` dot blinks once | 380ms / 240ms / 220ms |

## Component transitions

| Transition | Behavior |
| --- | --- |
| Page change | The new page of questions rises 10px and fades in (`ex-page-in`, 380ms, `ex-ease-out`) after the list jumps to the top; navigation is never delayed |
| Statistics open | The panel grows from 0 to its height (`grid-template-rows`) while fading and sliding 4px, `ex-dur-base`, `ex-ease-out`; closing reverses it |
| Feedback in | The correction banner rises 8px and fades in (`ex-rise`, 380ms) when a question is confirmed |
| List load | Rows rise 8px and fade in, staggered 40ms, 380ms ease-out |
| Answer feedback | Correct option pops (scale .9 → 1.06 → 1, 380ms spring); incorrect option shakes (±4px, 240ms ease-out); eliminated and disabled fade to 50–55% in 220ms; the elimination scissors fades in on option hover in `ex-dur-fast` with `ex-ease-out` (opacity plus a 4px translate, slot reserved, no layout shift); the strike-through color fades in over `ex-dur-base`; clicking the scissors plays a snip (blades close and reopen, ±17°, `ex-dur-base`) | none under reduced motion |
| Theme switch | New theme revealed as a circle growing from the toggle button (View Transitions, 480ms ease-out); fallback is a 380ms color cross-fade; none under reduced motion |
| Mobile sheet | Slides up from the bottom, 220ms ease-out; closing uses ease-in |

```css
.ex-slide { animation: ex-slide-in var(--ex-dur-base) var(--ex-ease-out) both; }  /* set --ex-from: -14px when going back */
.ex-rise  { animation: ex-rise var(--ex-dur-slow) var(--ex-ease-out) both; animation-delay: calc(var(--i, 0) * 40ms); }
```

## Reduced motion and accessibility

- With `prefers-reduced-motion: reduce`, keyframes stop and transitions drop to about 0ms; the `.ex-reduce` class does the same for demos and tests.
- Page changes, statistics and feedback switch content instantly; state is still shown by color, border and text.
- No flashing and no motion faster than 3 times per second.
- The focus ring (2px `ex-focus`, 2px offset) appears instantly.
- Nothing essential is animation-only.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
}
```
