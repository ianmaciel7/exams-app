# Tokens

Source: `tokens.json`. All values are provisional; no application integration.

## Colors

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--ground` | `#FAFAF9` | `#17181B` | Reading canvas |
| `--ink` | `#1C1D21` | `#F2F2F4` | Primary reading text |
| `--muted` | `#555861` | `#B8BAC2` | Secondary text and neutral question index |
| `--brand` | `#222329` | `#E8E8EA` | Primary action; retained compatibility name, not the brand pigment |
| `--on-brand` | `#FFFFFF` | `#18191D` | Primary action text |
| `--brand-mark` | `#A50E50` | `#FF8BB8` | Signature pigment; identity only, not evaluation |
| `--tint` | `#E7E7E9` | `#34363D` | Selected surface; pair with radio, weight or current-page cue |
| `--focus` | `#2859B6` | `#9BBEFF` | Keyboard focus, separated by a visible gap |
| `--correct` | `#196040` | `#92D5AE` | Correct evaluation text and indicator |
| `--incorrect` | `#A12B36` | `#FFB2B6` | Incorrect evaluation text and indicator |
| `--technical-error` | `#795015` | `#F1CB81` | Technical failure text, separate from evaluation |
| `--navigation` | `#F0F0EF` | `#202126` | Persistent navigation surface |
| `--surface-raised` | `#FFFFFF` | `#23252A` | Popover and dialog surface |
| `--surface-hover` | `#EEEEEF` | `#2A2C31` | Neutral hover surface |
| `--surface-pressed` | `#DDDEE1` | `#373941` | Neutral pressed surface |
| `--surface-disabled` | `#EEEEEF` | `#292B31` | Disabled control surface; no color-only meaning |
| `--surface-pending` | `#F0F0F1` | `#292B31` | Pending surface, preserve control geometry |
| `--action-hover` | `#34363D` | `#D6D7DC` | Primary action hover fill |
| `--action-pressed` | `#111216` | `#BEC0C8` | Primary action pressed fill |
| `--boundary` | `#747780` | `#898D98` | Functional radio/input boundary, not a decorative workspace seam |
| `--divider` | `#DADBDD` | `#34363D` | Optional non-interactive divider |
| `--tooltip` | `#222329` | `#E8E8EA` | Tooltip fill |
| `--on-tooltip` | `#FFFFFF` | `#18191D` | Tooltip text |
| `--question-index` | `#555861` | `#B8BAC2` | Neutral index independent of brand |
| `--scrim` | `#000000` | `#000000` | Overlay base; opacity defined separately |

## Text styles

| Class | Family | Size / line height | Weight | Usage |
|---|---|---|---|---|
| `.display` | sans | 64px / 1.0 | 600 | Brand composition only |
| `.heading` | sans | 30px / 36px | 600 | Screen title |
| `.question` | sans | 18px / 27px | 500 | Question heading |
| `.body` | sans | 16px / 26px | 400 | Long reading |
| `.label` | sans | 14px / 20px | 500 | Controls and navigation |
| `.caption` | sans | 12px / 18px | 400 | Secondary metadata |
| `.index` | mono | 23px / 28px | 500 | Tabular question number |
| `.index-label` | mono | 10px / 14px | 500 | Question number label |

## spacing

| Token | Value | Usage |
|---|---|---|
| `--space-1` | 4px | Inline micro gap |
| `--space-2` | 8px | Icon/text gap |
| `--space-3` | 12px | Related elements |
| `--space-4` | 16px | Controls |
| `--space-5` | 20px | Question gutter and mobile inset |
| `--space-6` | 24px | Section spacing |
| `--space-8` | 32px | Question separation |
| `--space-10` | 40px | Desktop reading inset |
| `--space-12` | 48px | Large separation |

## radius

| Token | Value | Usage |
|---|---|---|
| `--radius-none` | 0px | Flush workspace seams |
| `--radius-control` | 4px | Compact controls |
| `--radius-group` | 8px | Contained overlays only |
| `--radius-round` | 999px | Radio indicators only |

## shadow

| Token | Value | Usage |
|---|---|---|
| `--shadow-popover` | 0 1px 3px rgba(17,18,22,.12), 0 8px 24px rgba(17,18,22,.10) / 0 1px 3px rgba(0,0,0,.4), 0 8px 24px rgba(0,0,0,.35) | Transient elevation, never on reading cards |

## motion

| Token | Value | Usage |
|---|---|---|
| `--duration-feedback` | 100ms | Color and opacity response |
| `--duration-overlay` | 180ms | Drawer and popover transition |
| `--ease-out` | cubic-bezier(0.2, 0.8, 0.2, 1) | Deceleration for entering overlays |

## opacity

| Token | Value | Usage |
|---|---|---|
| `--scrim-light` | 0.40 | Light modal scrim |
| `--scrim-dark` | 0.56 | Dark modal scrim |

## size

| Token | Value | Usage |
|---|---|---|
| `--target-min` | 44px | Interactive target intent |
| `--question-gutter` | 53px | Question margin width |
| `--question-gap` | 20px | Margin to statement gap |
| `--rail-width` | 64px | Collapsed navigation rail |
| `--sidebar-width` | 272px | Expanded navigation |
| `--reading-max` | 740px | Provisional maximum reading measure |
