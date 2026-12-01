**Status: proposal pending approval.**

Exams App is a personal reading app for public-service exam questions. It should feel like a printed exam booklet, read calmly and at your own pace: paper, ink, one pen colour.

## Brand principles

- **Paper first.** Every surface is `paper`. The exam content is the interface, and the chrome around it stays quiet.
- **Ink, not decoration.** Text is `ink` or `ink-muted`. Use `pen` for the one thing the eye should follow (the selected exam, the current question, a link). Use `highlight` as a marker: at most one per view, always behind `ink` text, never as a text colour.
- **The answer sheet is the motif.** The circled letters A to E of the answer card are the brand's shape. Use plain circles in `pen` or `ink` for pattern and identity. Never use colour or a filled circle to say right or wrong: the prototype shows no correction.
- **Faithful to the page.** Questions, options, images and tables appear as printed. Never retype in a friendlier voice, recolour, crop or filter exam content.

## Content fundamentals

- Interface language is Brazilian Portuguese. Exam content stays exactly as printed in the official file.
- Sentence case everywhere. Start actions with a verb. No exclamation marks, emoji, streaks, praise or other game language.
- Name things as the exam board prints them: "DATAPREV 2026", "PPSA 2025". Show position and board as secondary text.
- Real copy to follow: "Escolha um concurso", "Questão 12 de 70", "Anterior", "Próxima", "Analista de Tecnologia da Informação · FGV".
- Say what is missing plainly: "Esta questão não tem imagem." No apologies, no cleverness.

## Visual foundations

**Colour.** Page and cards: `paper`; quiet panels such as the sidebar: `paper-sunk`. Body text: `ink` on `paper` and `paper-sunk`. Secondary text: `ink-muted`. Separators: `rule`. Borders of controls and focus outlines: `line` (3:1 on `paper`), or `pen` for focus. Text on a `pen` fill: `paper`. Colour is never the only signal: pair it with a label, a position or a weight.

**Contrast, measured.** `ink` on `paper` 16.3:1 · `ink` on `paper-sunk` 14.9:1 · `ink-muted` on `paper` 7.4:1 · `ink-muted` on `paper-sunk` 6.8:1 · `pen` on `paper` 8.8:1 · `paper` on `pen` 8.8:1 · `ink` on `highlight` 10.8:1 · `line` on `paper` 3.1:1. `rule` is a decorative separator only (1.4:1), never a control border.

**Type.** Three voices, all from Google Fonts, so no font files are stored here. `reading` (Source Serif 4) sets exam statements, base texts and long reading. `interface` (IBM Plex Sans) sets navigation, labels and controls. `code` (IBM Plex Mono) sets SQL, Java and other listings in exam questions. The size scale, weights and line lengths are set in the Design System.

**Imagery.** The only images are the ones printed in the exams: photographs, charts, cartoons, diagrams. Show them whole, with their printed caption and source line.

## Logo

No logo exists. Set the name "Exams App" in `reading`, in `ink`. Do not draw a mark. A mark, if wanted, is a decision for the owner.

## Iconography

Not chosen yet. The Design System picks one icon set. Until then use text labels and the circle motif, never emoji.

## Not defined yet

Spacing, corner radii, shadows, text sizes, dark theme, motion and components belong to the Design System and Motion approval points. Do not invent them from this brand book.

<!-- open-artifact:usage (generated, do not edit) -->
## Consuming this system (generated — do not edit)

Load the compiled tokens; every token is a CSS custom property and every text style a class:

```html
<link rel="stylesheet" href="tokens.css">
```

For example `var(--paper)`.

Text styles are classes: `<h1 class="reading">`.


## Index (generated — do not edit)

- `api/tokens.md` — Tokens
- `api/README.md` — Exams App — agent reference
<!-- /open-artifact:usage -->
