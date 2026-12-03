# Tokens

Every token is a CSS custom property defined by `tokens.css`.

## Colors

Themes: `light` (Light), `dark` (Dark).

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--ex-violet` | `#8b5cf6` | `#8b5cf6` | Brand accent. selected states, question pill accents. Not for small text on white. |
| `--ex-violet-ink` | `#6d3fd6` | `#b9a2ff` | Violet for text and icons on white (6:1). Option letters, links to actions. |
| `--ex-blue` | `#3b8cf5` | `#3b8cf5` | Brand blue. Decorative fields. |
| `--ex-link` | `#1d6fe0` | `#6aa8ff` | Blue for text links on white (4.9:1). |
| `--ex-green` | `#22c55e` | `#22c55e` | Brand green. Positive highlights. |
| `--ex-orange` | `#f97316` | `#f97316` | Brand orange. |
| `--ex-pink` | `#ec4899` | `#ec4899` | Brand pink. |
| `--ex-red` | `#ef4444` | `#ef4444` | Reserved for errors; small use. |
| `--ex-ink` | `#0b0b0c` | `#f2f2f3` | Primary buttons, user bubbles, question-number pill. Use ex-on-ink for text on it. Near-white in dark. |
| `--ex-text` | `#111113` | `#ececec` | Body text on ex-surface. |
| `--ex-text-2` | `#6e6e73` | `#a0a0a6` | Secondary text on ex-surface and ex-surface-2 (4.9:1). |
| `--ex-line` | `#e6e6ea` | `#2c2c2e` | Hairlines and borders. |
| `--ex-surface` | `#ffffff` | `#1c1c1c` | Content background. |
| `--ex-surface-2` | `#f7f7f8` | `#161616` | Sidebar background. |
| `--ex-surface-3` | `#e9e9ec` | `#2a2a2c` | Hover and selected row background. |
| `--ex-canvas` | `#eaf2ff` | `#0e0e10` | Soft blue backdrop behind the app window. |
| `--ex-focus` | `#2563eb` | `#6aa8ff` | Keyboard focus ring. |
| `--ex-accent` | `{ex-violet}` | `{ex-violet}` | Semantic alias for the accent. |
| `--ex-annulled-bg` | `{ex-warn-bg}` | `{ex-warn-bg}` | Alias of ex-warn-bg (annulled notice). |
| `--ex-annulled-fg` | `{ex-warn}` | `{ex-warn}` | Alias of ex-warn (annulled notice). |
| `--ex-bubble` | `#efeff1` | `#2a2a2c` | Neutral (assistant-style) bubble and option background. |
| `--ex-teal` | `#14b8a6` | `#14b8a6` | Brand teal. |
| `--ex-on-ink` | `#ffffff` | `#111113` | Text and icons on ex-ink. |
| `--ex-ok` | `#15803d` | `#4ade80` | Correct answer: border, letter and icon (4.6:1 on ex-ok-bg, 5.0:1 on white). |
| `--ex-ok-bg` | `#e6f7ec` | `#12301d` | Background of a correct option or message. |
| `--ex-bad` | `#c62828` | `#f87171` | Incorrect answer: border, letter and icon (5.2:1 on ex-bad-bg). |
| `--ex-bad-bg` | `#fdeaea` | `#3a1717` | Background of an incorrect option or message. |
| `--ex-warn` | `#b45309` | `#fdba74` | Annulled question and warnings: text and border (4.6:1 on ex-warn-bg). |
| `--ex-warn-bg` | `#fff4ed` | `#3a2414` | Background of the annulled notice and warnings. |
| `--ex-info` | `{ex-link}` | `{ex-link}` | Informational feedback and answered-without-key text/icon (4.9:1 on light, 5.2:1 on dark). |
| `--ex-info-bg` | `#eaf1ff` | `#17283f` | Background of informational feedback banners and answered-without-key pills. |
| `--ex-line-strong` | `#767680` | `#85858a` | Borders of interactive rows (options, inputs) that must remain visible; hairlines keep using ex-line. |
| `--ex-scrim` | `rgba(10,10,12,0.32)` | `rgba(0,0,0,0.55)` | Backdrop behind sheets and slide-over panes. |

## Text styles

| Class | Family | Size / line height | Weight | Usage |
|---|---|---|---|---|
| `.title` | var(--font-sans) | 28px / 34px | 700 | Page title. |
| `.heading` | var(--font-sans) | 20px / 26px | 600 | Section heading. |
| `.stem` | var(--font-sans) | 17px / 28px | 400 | Question statement (reading size, 60 to 72 characters per line). |
| `.body` | var(--font-sans) | 15px / 22px | 400 | Options, bubbles, body text. |
| `.option` | var(--font-sans) | 16px / 24px | 400 | Answer option text. |
| `.row-title` | var(--font-sans) | 15px / 20px | 500 | Exam name in the sidebar. |
| `.small` | var(--font-sans) | 13px / 18px | 400 | Meta and secondary text. |
| `.caption` | var(--font-sans) | 12px / 16px | 600 | Labels, uppercase section titles. |
| `.overline` | var(--font-sans) | 11px / 16px | 600 | Pane and sidebar section labels (uppercase, wide tracking). |
| `.code` | var(--font-mono) | 14px / 22px | 400 | SQL, Java, and technical code blocks inside official exam statements. |
| `.uid` | var(--font-mono) | 12px / 16px | 500 | Question identifiers, token values, and tabular numeric metrics. |

## Font families

- `--font-sans`: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, system-ui, sans-serif
- `--font-mono`: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace

## Font files

| Family | File | Weight | Style |
|---|---|---|---|
| Inter | `fonts/Inter-Variable.woff2` | 100 900 | normal |
| JetBrains Mono | `fonts/JetBrainsMono-Variable.woff2` | 100 800 | normal |

## Shadows

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--ex-shadow-1` | 0 1px 2px rgba(0,0,0,0.06) | 0 1px 2px rgba(0,0,0,0.5) | Raised surfaces: dock, floating buttons. |
| `--ex-shadow-2` | 0 8px 30px rgba(20,40,90,0.12) | 0 8px 30px rgba(0,0,0,0.6) | Popovers and the app window. |
| `--ex-shadow-3` | 0 16px 48px rgba(10,20,40,0.18) | 0 16px 48px rgba(0,0,0,0.7) | Sheets and the slide-over pane. |

## Spacing

| Token | Value | Usage |
|---|---|---|
| `--ex-1` | `4px` | Icon gaps. |
| `--ex-2` | `8px` | Tight gaps. |
| `--ex-3` | `12px` | Row padding. |
| `--ex-4` | `16px` | Default gap and gutter. |
| `--ex-5` | `24px` | Card padding. |
| `--ex-6` | `32px` | Section spacing. |
| `--ex-7` | `48px` | Page spacing. |

## Radius

| Token | Value | Usage |
|---|---|---|
| `--ex-r-sm` | `8px` | Small controls. |
| `--ex-r-md` | `12px` | Rows, options. |
| `--ex-r-lg` | `18px` | Bubbles, cards, app window. |
| `--ex-r-full` | `999px` | Pills and buttons. |

## Duration

| Token | Value | Usage |
|---|---|---|
| `--ex-dur-instant` | `80ms` | Color or opacity feedback. |
| `--ex-dur-fast` | `120ms` | Press, hover nudge. |
| `--ex-dur-base` | `220ms` | Row, option and question transitions. |
| `--ex-dur-slow` | `380ms` | List load, pop, shape morph. |
| `--ex-dur-morph` | `480ms` | Shape morph transitions. |

## Easing

| Token | Value | Usage |
|---|---|---|
| `--ex-ease-out` | `cubic-bezier(.22, 1, .36, 1)` | Default for entering and settling. |
| `--ex-ease-in` | `cubic-bezier(.64, 0, .78, 0)` | Elements leaving the screen. |
| `--ex-ease-in-out` | `cubic-bezier(.65, 0, .35, 1)` | Moves between two resting places. |
| `--ex-ease-spring` | `cubic-bezier(.34, 1.56, .64, 1)` | Playful overshoot (pop). |
| `--ex-ease-spring-soft` | `linear(0, 0.16, 0.49, 0.81, 1.02, 1.12, 1.13, 1.1, 1.06, 1.02, 0.99, 0.98, 0.98, 0.99, 0.99, 1, 1, 1, 1)` | Spring-like settle (stiffness 170, damping 14) as CSS linear(). |

## Layout

| Token | Value | Usage |
|---|---|---|
| `--ex-sidebar-w` | `280px` | Desktop exam sidebar width (three-pane shell). |
| `--ex-content-max` | `720px` | Maximum reading column width: 60 to 72 characters at the reading text size. |
| `--ex-bp-mobile` | `768px` | Below this width the shell is a single column (phone layout). |
| `--ex-pane-w` | `320px` | Supporting pane width (right side). |
| `--ex-rail-w` | `64px` | Collapsed sidebar rail width (768 to 1279px, or wide screens when the sidebar is collapsed). |
| `--ex-topbar-h` | `56px` | Height of the slim sticky top bar. |
| `--ex-bp-rail` | `1024px` | Below this width the sidebar collapses to a rail and the pane becomes a slide-over. |
| `--ex-bp-wide` | `1280px` | From this width the sidebar, reading column and supporting pane sit side by side. |
