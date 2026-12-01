# Motion

Microinteractions are simple, short and calm. Only `transform` and `opacity` animate. Motion never blocks reading or navigation.

| Moment | Effect | Duration and easing |
| --- | --- | --- |
| List load | Rows rise 8px and fade in, staggered 40ms | 380ms, ease-out `cubic-bezier(.22,1,.36,1)` |
| Row hover or press | Background fades; press scales to .97 | 120–220ms |
| Exam selected | Avatar pops (.9 → 1.06 → 1) | 380ms, spring `cubic-bezier(.34,1.56,.64,1)` |
| Avatar idle | Eyes blink every 5s; hover rotates −4° and scales 1.08 | 220ms |
| Question change | Content slides in 14px from the right (from the left when going back) | 220ms, ease-out |
| Option hover | 2px nudge and violet border | 120–220ms |
| Option selected | Violet border and tint fade in | 220ms |

**Reduced motion.** With `prefers-reduced-motion: reduce` every animation stops and transitions drop to about 0ms; state changes remain visible through color and border.

**Tokens.** `--ex-ease-out`, `--ex-ease-spring`, `--ex-dur-fast` (120ms), `--ex-dur-base` (220ms), `--ex-dur-slow` (380ms). Keyframes `ex-rise`, `ex-pop`, `ex-blink`, `ex-slide-in` live in `motion.css` in the repository.
