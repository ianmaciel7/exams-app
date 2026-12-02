# Motion

> **Status: Stage 2 active specification (pending final visual approval).** Built from `tokens.json`, `components/bundle.css`, and `character.js`, and showcased in the dedicated `Motion System` artifact (`artifacts/motion/`). Technical alignment here does not constitute final visual approval.

Each pattern below has a live, interactive demo in the **Motion** group of the Components view, with reusable code and behavior notes in that component's README. All values come from `tokens.json` (`duration`, `easing`) and the utilities in `components/bundle.css`.

| Pattern | Demo (component) | What it shows |
| --- | --- | --- |
| Motion Principles | `MotionPrinciples` | Four principles, each with a tiny working example |
| Motion Tokens | `MotionTokens` | Every duration and easing token, playable |
| Duration, Easing, Spring Physics | `EasingSpring` | Token easings plus a real spring simulation with curve |
| Shape Morphing | `ShapeMorph` | Avatar forms morphing through one shared path |
| Microinteractions | `Microinteractions` | Row, option and button feedback |
| Component Transitions | `ComponentTransitions` | Page change, list load, mobile sheet |
| Animated Brand Identity | `AnimatedBrand` | Round characters that bob, blink, follow the pointer, squash and change state |
| Reduced Motion and accessibility | `ReducedMotion` | Simulated and real reduced motion, with rules |

## Principles

1. **Calm.** Only `transform` and `opacity` animate; nothing moves while someone reads.
2. **Confirm, never block.** Functional feedback (state changes) is at most 220ms. Decorative celebration (pop 380ms, shake 240ms) never blocks input or navigation, and navigation is never delayed by an animation.
3. **Character, not decoration.** Personality lives in the exam avatars (blink, pop, tilt), not in the chrome.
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
| `--ex-ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | Playful overshoot (avatar pop) |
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

## Shape morphing

All avatar shapes use the same path structure (one start point and four cubic segments), so any shape interpolates into any other by tweening the 26 numbers. Eyes stay in place and scale up by about 8% mid-morph.

```js
function morph(el, from, to, ms = 480, ease = t => 1 - Math.pow(1 - t, 3)) {
  const t0 = performance.now();
  (function frame(now) {
    const t = Math.min(1, (now - t0) / ms), e = ease(t);
    const a = from.map((v, i) => v + (to[i] - v) * e);
    let d = `M${a[0]} ${a[1]}`; for (let i = 2; i < a.length; i += 6) d += `C${a.slice(i, i + 6).join(' ')}`;
    el.setAttribute('d', d + 'Z'); if (t < 1) requestAnimationFrame(frame);
  })(t0);
}
```

## Microinteractions

| Element | Trigger | Effect | Timing |
| --- | --- | --- | --- |
| Exam row | Hover | Background to `ex-surface-3`; avatar scales 1.08 and tilts −4° | 220ms, spring |
| Exam row, button | Press | Scale to .97 | 120ms, ease-out |
| Option | Hover | 2px nudge | 120ms |
| Option | Select | Bubble turns black, text white | 220ms |
| Avatar | Idle | Eyes blink at random moments (see Random behavior: each avatar runs its own scheduler, 0.9 to 4.8s wait), never on a fixed rhythm | 260ms, scaleY to .1 |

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

## Animated brand identity

The standard exam avatar is a simple round character (a "dot") in one vivid color, with two slanted white eyes. It is always alive and always gentle:

| Behavior | Effect | Timing |
| --- | --- | --- |
| Idle | Random actions drawn per avatar (see Random behavior); no fixed loop | 0.9 to 4.8s between actions |
| Blink | Eyes squash to 10% height, at random moments (14% double blink) | 260ms (canonical) |
| Look | Eyes move up to 2.5px toward the pointer (`ExamsUI.lookAt()`) | 120ms |
| Hover | Scale 1.1 and tilt −5° | 380ms, spring |
| Click or select | Squash and stretch, or pop on selection | 380ms |
| Thinking | Eyes narrow, bob speeds up | state class |
| Happy | Eyes become happy arcs, repeated squash | state class |

**Random behavior.** Nothing loops on a fixed rhythm. Each avatar runs its own scheduler: after a random wait (0.9 to 4.8s, scaled by personality) it draws one action at random from a weighted pool, so avatars never move in sync and the pattern is never readable. Actions: blink (260ms), double blink, glance in a random direction (0.5 to 1.5s), tilt (4 to 12°), hop with squash (3 to 9px), wiggle, a rare quick spin, slow bob, widen eyes, squint. While the pointer is moving, the avatar follows its personality's gaze rule instead of glancing at random. With reduced motion nothing runs.

**Personalities.** A personality is only a bias on the random draw and on the gaze rule. Each exam avatar has its own temperament, so no two characters behave alike. The same character keeps its temperament everywhere it appears (sidebar, header, cards).

| Personality | Gaze | Favors in the random pool | Wait scale | Hover |
| --- | --- | --- | --- | --- |
| Curious (e.g. DATAPREV, violet) | Follows the pointer, up to 2.6px | Glances, widening eyes, blinks | ×1 | Eyes widen (scaleY 1.18), tilt −5° |
| Shy (e.g. PPSA, green) | Looks away from the pointer, up to 1.7px | Blinks and double blinks, squints, tilts | ×1.1 | Eyes squint to 50%, shrinks to 0.94 |
| Playful (orange) | Follows with a springy lag, up to 2.9px | Hops, wiggles, the rare spin | ×0.65 (busier) | Wiggle (−14°, +10°, −4°), 600ms |
| Sleepy | Looks down, slightly toward the pointer, 1.8px | Slow blinks, squints, slow bobs | ×1.5 (calmer) | Wakes up: eyes open, pop |

### Procedural character engine (single source of truth)

`artifacts/design-system/project/character.js` is the single source of truth for the framework-free procedural engine (`window.ExamsCharacter`), synchronized to the embedded copy in `components/bundle.js` (`ExamsUI.createCharacter`) and the portable copy in `artifacts/prototype/canvas/`. No third-party assets, recipes, or code are used.

| Aspect | Rule |
| --- | --- |
| Randomness | One small PRNG (mulberry32) per avatar, seeded from the avatar's name, so each character is different but reproducible |
| Initial phase | The first action waits a random 0 to 3s, so a list of avatars never starts in sync |
| Action queue | A weighted shuffle bag (blink 5, glance 4, expression 2, bob 2, tilt 1, hop 1) is shuffled with the PRNG, drained one action at a time, never repeats the previous action, then refilled. Wait between actions: 0.9 to 4.8s |
| Blink | 260ms; the eyes are fully closed at 45%; ease-in-out both ways. About 14% of blinks are double blinks (second blink 120ms later) |
| Through the blink | 40% of gaze changes and half of expression changes are applied at the closed moment of a blink, so the change is hidden |
| Gaze and expression | Gaze target and expression (neutral, wide, squint, happy, sleepy) change at random intervals and return to neutral after 1 to 2.5s |
| Springs | Semi-implicit Euler at a fixed 120Hz step for gaze, squash, tilt, hop and eye openness |
| Squash and stretch | Click or hop injects velocity into a spring; the body scales (1 + s, 1 − s) so volume feels conserved |
| Pointer | Gaze points toward the pointer, limited to 2.5px (1.4px in compact), eased with tanh and a spring; random glances are suppressed for 1.8s after the last pointer move |
| Compact mode | Under 48px: no tilt, hop, expressions or double blink; smaller gaze reach |
| Performance | One shared loop for all characters; IntersectionObserver pauses off-screen characters; the loop stops on a hidden tab and when nothing is active |
| Reduced motion | Static rest pose, no loop, no pointer listener work; reacts live to the system setting |

```js
const c = ExamsCharacter.create(svgEl, { seed: 'DATAPREV 2026' }); // svg built like .ex-av
c.squash(); c.setExpression('happy'); c.setStatic(true); c.destroy();
```

Characters never gain mouths or limbs, and no third-party mascot is copied. Alternate silhouettes (`blob`, `drop`, `cloud`, `square`) remain available. This is an exploration of the direction, not an approved identity.

```js
// Pointer-follow eyes for every .ex-av on the page.
const stop = ExamsUI.lookAt(document);  // call stop() to detach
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
