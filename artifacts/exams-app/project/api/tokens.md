# Tokens

Every token is a CSS custom property defined by `tokens.css`.

## Colors

| Token | Light | Usage |
|---|---|---|
| `--paper` | `#ffffff` | Page and card background. Body text on it is ink or ink-muted. |
| `--paper-sunk` | `#f3f5f8` | Quiet panels such as the sidebar. Text on it is ink or ink-muted. |
| `--ink` | `#172033` | Body text and headings on paper and paper-sunk (16.3:1 and 14.9:1). Also the text colour on highlight (10.8:1). |
| `--ink-muted` | `#4a566b` | Secondary text on paper and paper-sunk (7.4:1 and 6.8:1). |
| `--pen` | `#1f44a0` | The one colour the eye follows: selection, current position, links, focus outline. 8.8:1 on paper. Text on a pen fill is paper. |
| `--highlight` | `#f4d03f` | Marker fill behind ink text, at most one per view. Never a text colour. |
| `--line` | `#8a94a6` | Control borders on paper (3.1:1). Not for text. |
| `--rule` | `#d3d9e2` | Decorative separators only (1.4:1 on paper). Never a control border. |

## Text styles

| Class | Family | Size / line height | Weight | Usage |
|---|---|---|---|---|
| `.reading` | var(--font-reading) | 18px / 1.6 | 400 | Exam statements, base texts and long reading. Sample size only; the scale is set in the Design System. |
| `.interface` | var(--font-interface) | 15px / 1.5 | 400 | Navigation, labels and controls. Sample size only; the scale is set in the Design System. |
| `.code` | var(--font-code) | 14px / 1.5 | 400 | SQL, Java and other listings printed in exam questions. Sample size only; the scale is set in the Design System. |

## Font families

- `--font-reading`: "Source Serif 4", Georgia, serif
- `--font-interface`: "IBM Plex Sans", system-ui, sans-serif
- `--font-code`: "IBM Plex Mono", ui-monospace, monospace
