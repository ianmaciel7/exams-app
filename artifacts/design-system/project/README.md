# Exams App

Design system for the Exams App prototype: a calm, colorful way to read real exam questions (DATAPREV 2026, PPSA 2025) on desktop and phone. The question is always the hero; color and character live in the exam avatars and small moments.

## Direction (Brand Exploration, closed)

Decision from Ian, 2026-12-01: a light, friendly direction inspired by light chat apps with colorful character avatars, with an identity of our own. No third-party names, mascots or exact shapes. Reference image: `References/design/grok-bot/grok-bot-color-reference.png` (inspiration only). Prior evidence remains in `artifacts/brand-exploration`.

## Brand Guidelines

**Principles**
- Calm focus: chrome stays quiet; the question leads.
- Friendly, not childish: character and color appear in avatars and small details.
- Faithful content: statements, tables and images appear exactly as in the original exam. Annulled questions show as annulled, without an answer key.
- Alive but gentle: motion confirms actions and never delays reading.

**Content fundamentals.** UI copy is short, direct Portuguese ("Escolha um concurso", "Próxima"). Project documents are in English. Use the exam's own numbering and wording.

**Visual foundations.** Light surfaces (`ex-surface`, `ex-surface-2` sidebar) on a soft blue canvas. Vivid violet, blue, green, orange and pink are for avatars and accents, never large text blocks. Ink (`ex-ink`) carries the question-number pill and primary buttons. Radii are generous (12 rows, 18 bubbles and cards, pill buttons). Shadows are soft and used only on the app window. Type follows the platform UI font (SF Pro on Apple devices, Inter elsewhere): body 15px, exam names 15px/500, meta 13px, question statement 16px. Bubbles and options use 18px radius; the selected option turns into a black bubble. Spacing follows a 4px grid.

**Characters.** Each exam gets a simple round character (a "dot") in its own vivid color, with two slanted eyes that blink; they idle-bob and follow the pointer. Other silhouettes are alternates, not the default. Eyes are the only face detail. Do not add mouths, limbs or third-party mascots.

**Iconography.** Simple 1.5px line icons (search, chevron, close) in `ex-text-2`; avatars are the only filled color shapes.

**Dark theme.** A dark theme (near-black `ex-surface` #1c1c1c, sidebar #161616, hairlines #2c2c2e, text #ececec) follows the dark Grok Bot reference. Brand colors stay the same; `ex-ink` flips to near-white with `ex-on-ink` text, so the selected option is a light bubble on dark. Switch with the ThemeToggle (`ExamsUI.setTheme`); with no choice the system setting applies.

**Feedback colors.** Semantic tokens for answering: `ex-ok` (correct), `ex-bad` (incorrect) and `ex-warn` (annulled, warnings), each with a `-bg` pair, in light and dark. Never rely on color alone: correct and incorrect options also show a ✓ or ✕ mark; eliminated options are struck through.

**Contrast.** Text meets 4.5:1: use `ex-violet-ink` and `ex-link` for colored text on white, never `ex-violet` or `ex-blue`.

**Layout.** Sidebar 320px with exams; content column up to 760px. Under 760px the sidebar becomes a top sheet. Questions, options, tables and images stack in one column.

<!-- open-artifact:usage (generated, do not edit) -->
## Consuming this system (generated — do not edit)

Load the compiled tokens; every token is a CSS custom property and every text style a class:

```html
<link rel="stylesheet" href="tokens.css">
```

Themes: `light`, `dark`. The first applies by default; set `data-theme="<id>"` on any element to switch its subtree.

For example `var(--ex-violet)`, `var(--ex-1)`, `var(--ex-r-sm)`.

Text styles are classes: `<h1 class="title">`.

Components are React components on `window.ExamsUI` after loading `components/bundle.js` and `components/bundle.css`:

```js
const { Avatar, ExamRow, Option } = window.ExamsUI;
```

- Inter (100 900, normal): `fonts/Inter-Variable.woff2`.
- JetBrains Mono (100 800, normal): `fonts/JetBrainsMono-Variable.woff2`.

## Index (generated — do not edit)

- `api/tokens.md` — Tokens
- `api/components/Avatar.md` — Avatar
- `api/components/ExamRow.md` — ExamRow
- `api/components/Option.md` — Option
- `api/components/QuestionHeader.md` — QuestionHeader
- `api/components/AnnulledNotice.md` — AnnulledNotice
- `api/components/NavButtons.md` — NavButtons
- `api/components/ThemeToggle.md` — ThemeToggle
- `api/components/AnimatedBrand.md` — AnimatedBrand
- `api/components/ComponentTransitions.md` — ComponentTransitions
- `api/components/EasingSpring.md` — EasingSpring
- `api/components/Microinteractions.md` — Microinteractions
- `api/components/MotionPrinciples.md` — MotionPrinciples
- `api/components/MotionTokens.md` — MotionTokens
- `api/components/ReducedMotion.md` — ReducedMotion
- `api/components/ShapeMorph.md` — ShapeMorph
- `api/README.md` — Design System — agent reference
<!-- /open-artifact:usage -->
