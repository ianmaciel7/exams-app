# Exams App

Design system for the Exams App prototype: a calm, colorful way to read real exam questions (DATAPREV 2026, PPSA 2025) on desktop and phone. The question is always the hero; color lives in the exam marks and small moments.

## Direction (Brand Exploration, closed)

Decision from Ian, 2026-12-01: a light, friendly direction inspired by light chat apps, with an identity of our own. No third-party names, mascots or exact shapes. Reference image: `References/design/grok-bot/grok-bot-color-reference.png` (inspiration only). The Grok Bot-style animated dot character was only a reference and is not part of the product: it lives in `docs/references/design/grok-bot-character/` (2026-12-03). Prior evidence remains in `artifacts/brand-exploration`.

## Brand Guidelines

**Principles**
- Calm focus: chrome stays quiet; the question leads.
- Friendly, not childish: color appears in exam marks and small details.
- Faithful content: statements, tables and images appear exactly as in the original exam. Annulled questions show as annulled, without an answer key.
- Alive but gentle: motion confirms actions and never delays reading.

**Content fundamentals.** UI copy is short, direct Portuguese ("Escolha um concurso", "Próxima"). Project documents are in English. Use the exam's own numbering and wording.

**Visual foundations.** Light surfaces (`ex-surface`, `ex-surface-2` sidebar) on a soft blue canvas. Vivid violet, blue, green, orange and pink are for exam marks and accents, never large text blocks. Ink (`ex-ink`) carries the question-number pill and primary buttons. Radii are generous (12 rows, 18 bubbles and cards, pill buttons). Shadows are soft and used only on the app window. Type follows the platform UI font (SF Pro on Apple devices, Inter elsewhere): body 15px, exam names 15px/500, meta 13px, question statement 16px. Bubbles and options use 18px radius; the selected option turns into a black bubble. Spacing follows a 4px grid.

**Identity.** The product has no mascot or animated character (retired to `docs/references/design/grok-bot-character/`). Do not add mouths, limbs or third-party mascots. `ExamMark` represents an exam using a flat sheet with lines; its color supplements the visible exam title.

**Iconography.** Lucide-compatible inline SVGs (for offline artifact portability) on a `24×24` viewBox, `stroke-width: 1.75` (`round` caps and joins), in `currentColor` / `ex-text-2`. Standard optical sizes: `16px` (inline/badges), `20px` (buttons/controls), `24px` (header). Preserve existing identity icons (`ThemeToggle`, `ExamMark`).

**Dark theme.** A dark theme (near-black `ex-surface` #1c1c1c, sidebar #161616, hairlines #2c2c2e, text #ececec) follows the dark Grok Bot reference. Brand colors stay the same; `ex-ink` flips to near-white with `ex-on-ink` text, so the selected option is a light bubble on dark. Switch with the ThemeToggle (`ExamsUI.setTheme`); with no choice the system setting applies.

**Feedback colors.** Semantic tokens for answering: `ex-ok` (correct), `ex-bad` (incorrect), `ex-info` (answered without key / info), and `ex-warn` (annulled, warnings), each with a `-bg` pair, in light and dark. Never rely on color alone: correct and incorrect options also show a ✓ or ✕ mark; eliminated options are struck through.

**Contrast & Accessibility.** Baseline: WCAG 2.2 AA (`≥ 4.5:1` for normal text, `≥ 3:1` for UI controls/borders, keyboard navigation, `aria-live="polite"` feedback announcements, focus management on overlays, `prefers-reduced-motion`). Product usability targets (beyond WCAG AA minimum): touch targets `≥ 44px` on mobile and `≥ 36px` on desktop. Use `ex-text-2`, `ex-violet-ink`, and `ex-link` for colored/secondary text on light surfaces — never low-contrast greys (`#9a9aa6`) or bare `ex-violet`/`ex-blue`.

**Layout & Shape Exceptions.** Three-pane shell: sidebar `280px` (`--ex-sidebar-w`), reading column up to `720px` (`--ex-content-max`) and a supporting pane `320px` (`--ex-pane-w`) on `>= 1280px`; a `64px` rail (`--ex-rail-w`) from `1024px`; the pane becomes a slide-over from `768px` and a bottom sheet with a floating Dock below `768px` (`--ex-bp-mobile`), so the layout collapses so tables, images, and code blocks remain readable under continuous resize. Core radii follow `8 / 12 / 18 / 999`; justified visual exceptions (`22px` outer app window frame, `14px` nested data tables/subcards, soft blue canvas gradient) are preserved intentionally.

**Content Guidelines (UI PT-BR, Docs EN).** Official exam statements, options, tables, and captions are reproduced word for word (`Spec R6`). Standardized UI labels: `Responder`, `Refazer`, `Anterior`, `Próxima`, `Correção automática` (`Auto` on mobile, accessible name `Correção automática`), `Estatísticas`, `Questões`, `Correta`, `Incorreta`, `Respondida`, `Anulada`, `Alternativa eliminada`, and `Questão anulada — exibida como na prova original, sem gabarito.`

**Catalog organization.** `manifest.json` lists **reusable product components** (grouped under `Identity`, `Navigation`, `Actions`, `Inputs`, `Question`, `Feedback`, `Data Visualization`) separately from the **8 interactive Motion demo pages** (`Motion` group, `page: true`).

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
const { ExamMark, ExamRow, TopBar } = window.ExamsUI;
```

- Inter (100 900, normal): `fonts/Inter-Variable.woff2`.
- JetBrains Mono (100 800, normal): `fonts/JetBrainsMono-Variable.woff2`.

## Index (generated — do not edit)

- `api/tokens.md` — Tokens
- `api/components/ExamMark.md` — ExamMark
- `api/components/ExamRow.md` — ExamRow
- `api/components/Sidebar.md` — Sidebar
- `api/components/AppShell.md` — AppShell
- `api/components/TopBar.md` — TopBar
- `api/components/RegionHeader.md` — RegionHeader
- `api/components/SidebarToggle.md` — SidebarToggle
- `api/components/SidePanelToggle.md` — SidePanelToggle
- `api/components/FocusModeToggle.md` — FocusModeToggle
- `api/components/TabBar.md` — TabBar
- `api/components/TabItem.md` — TabItem
- `api/components/TabOverflow.md` — TabOverflow
- `api/components/AppSpaceHeader.md` — AppSpaceHeader
- `api/components/AppSidePanelHeader.md` — AppSidePanelHeader
- `api/components/SideWorkspace.md` — SideWorkspace
- `api/components/ResizeHandle.md` — ResizeHandle
- `api/components/PageHeader.md` — PageHeader
- `api/components/PageToolbar.md` — PageToolbar
- `api/components/EmptyState.md` — EmptyState
- `api/components/NavigatorModal.md` — NavigatorModal
- `api/components/QuestionNavigator.md` — QuestionNavigator
- `api/components/NavButtons.md` — NavButtons
- `api/components/ThemeToggle.md` — ThemeToggle
- `api/components/Button.md` — Button
- `api/components/Icon.md` — Icon
- `api/components/IconButton.md` — IconButton
- `api/components/Kbd.md` — Kbd
- `api/components/Switch.md` — Switch
- `api/components/EntityLink.md` — EntityLink
- `api/components/EntityTrail.md` — EntityTrail
- `api/components/EntityPreview.md` — EntityPreview
- `api/components/EntityHeader.md` — EntityHeader
- `api/components/QuestionHeader.md` — QuestionHeader
- `api/components/Option.md` — Option
- `api/components/AnnulledNotice.md` — AnnulledNotice
- `api/components/Badge.md` — Badge
- `api/components/AnswerFeedback.md` — AnswerFeedback
- `api/components/ProgressSummary.md` — ProgressSummary
- `api/components/Question.md` — Question
- `api/components/Pagination.md` — Pagination
- `api/components/BackToTop.md` — BackToTop
- `api/components/ComponentTransitions.md` — ComponentTransitions
- `api/components/Dock.md` — Dock
- `api/components/EasingSpring.md` — EasingSpring
- `api/components/ExamPane.md` — ExamPane
- `api/components/Microinteractions.md` — Microinteractions
- `api/components/MotionPrinciples.md` — MotionPrinciples
- `api/components/MotionTokens.md` — MotionTokens
- `api/components/PagerCompact.md` — PagerCompact
- `api/components/Popover.md` — Popover
- `api/components/ProgressRing.md` — ProgressRing
- `api/components/QuestionGrid.md` — QuestionGrid
- `api/components/ReducedMotion.md` — ReducedMotion
- `api/components/SupportingPane.md` — SupportingPane
- `api/components/Tooltip.md` — Tooltip
- `api/icons.md` — Icons
- `api/README.md` — Design System — agent reference
<!-- /open-artifact:usage -->
