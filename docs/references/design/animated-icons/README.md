# Animated icon libraries (reference only)

Saved on 2026-12-03 at Ian's request, to learn how professional animated icon sets behave. **Reference only:** no code, SVG or animation file from these libraries is copied into `artifacts/`. The Design System keeps its own registry and motion rules (`artifacts/design-system/project/motion.md` → Icon motion).

| Library | What it is | License (verified 2026-12-03) |
| --- | --- | --- |
| [Lucide Animated](https://github.com/pqoqubbw/icons) ([docs](https://www.mintlify.com/pqoqubbw/icons)) | Lucide icons as React components animated with Motion. Same geometry family as ours, so it is the closest reference | MIT (GitHub API) |
| [AnimateIcons](https://github.com/avijit07x/animateicons) | React animated icons, plus a CLI and an MCP server | MIT (GitHub API) |
| [useAnimations](https://useanimations.com/) ([React](https://github.com/useanimations/react-useanimations)) | Micro-animation icons shipped as Lottie files | MIT; attribution optional ([terms](https://useanimations.com/licencing-and-terms)) |
| [Its Hover](https://github.com/Nani-LM10/itshover) | Motion-based React icons, installed via shadcn | Unclear: the README says MIT, the mirror says Apache-2.0 |
| [Lordicon](https://lordicon.com/) | 46k+ animated icons (Lottie) | Freemium: the free tier requires attribution ([docs](https://lordicon.com/docs/license/attribution)) |
| [@animated-color-icons/lucide-wc](https://www.jsdelivr.com/package/npm/@animated-color-icons/lucide-wc) | Lucide hover animations in CSS only, with no JS dependency | ISC (package listing) |

## How Lucide Animated behaves (read from its source for our icons)

| Icon | Its motion | Our DS version |
| --- | --- | --- |
| `arrow-right` | Head and shaft move separately, 400ms | 2px nudge in its own direction, 220ms |
| `x` (close) | Strokes redraw with `pathLength` 0→1 | Rotate 90°, spring |
| `check` | Draw-on (`pathLength`) plus scale .5→1, 400ms | Scale 1.15, spring; pops when feedback appears |
| `search` | Lens takes a little circular trip (x/y keyframes), 1s | Tilt −14°, scale 1.06 |
| `menu` | Morphs into an X (rotate ±45°, middle line fades), spring 260/20 | Lines shorten in a 40ms stagger |
| `chevron-down` | One-shot bounce `y: [0, 2, 0]`, 500ms | 2px nudge while hovered; flips 180° when expanded |
| `external-link` | Arrow group squeezes (scale 1→.92→1), 500ms | Only the arrow moves 2px up and right |

## What we learned

- **One-shot, there and back.** Their motion runs once on hover and returns to rest (`[0, 2, 0]`). It does not hold the offset. That is calmer for an icon that stays hovered, and it is a candidate refinement for our nudges.
- **Parts move, not the whole icon.** They animate a sub-path, such as the arrow head or one menu line. Our registry has part classes (`dot`, `l1`–`l3`, `arrow`, `lens`, `divider`) for the same reason.
- **Their timings are longer than our rules.** Their durations are 400–1000ms. Our Calm principle caps functional feedback at 220ms.
- **Draw-on (`pathLength`) is their signature effect, but our rules exclude it.** It animates `stroke-dashoffset`, while the DS animates only `transform` and `opacity`. Adopting it would need Ian's approval as an explicit exception.
- **Controlled vs hover.** The icons expose `startAnimation`/`stopAnimation`, so a parent can trigger them, for example when a whole button is hovered. We get the same effect by triggering from the parent control in CSS.
- **Reduced motion** is not uniformly handled in these libraries. Ours is mandatory.
