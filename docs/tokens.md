# Tokens

Set these in a `[data-theme="…"]` block. The ones marked with * are needed; the rest has a default. Colours are written `light-dark(light, dark)`.

## Colour

| Token | What it is for |
| --- | --- |
| `--background` * | The page |
| `--foreground` * | Text |
| `--card` * | Surfaces on the page |
| `--popover` | Surfaces that float. Defaults to card |
| `--muted` * | Wells, tracks and quiet areas |
| `--muted-foreground` * | Secondary text |
| `--border` * | The edge of a surface |
| `--separator` | Lines inside a surface. Defaults to border |
| `--edge` | The edge of a quiet button. Defaults to 16% of foreground |
| `--input` * | The edge of a control. At least 3:1 |
| `--field` | The inside of a control. Defaults to card |
| `--primary` * | The main action |
| `--primary-foreground` * | Text on primary |
| `--secondary` * | Less important actions, chips |
| `--secondary-foreground` | Text on secondary. Defaults to foreground |
| `--accent` | The wash under a pointer. Defaults to 7% of foreground |
| `--signal` * | What is current, selected or live, and nothing else |
| `--signal-foreground` * | Text on signal |
| `--grip` | What can be moved by hand: the ball of a slider. Defaults to hold-stem |
| `--link` | Links in text. Defaults to foreground |
| `--ring` | The outer line of the focus style. Defaults to foreground |
| `--destructive` * | Errors and deleting |
| `--destructive-foreground` * | Text on destructive |
| `--success` * | Healthy, done |
| `--warning` * | Needs attention soon |
| `--info` * | Worth knowing |
| `--chart-1` * | First data series. chart-2 to chart-5 follow |

## Hold

| Token | What it is for |
| --- | --- |
| `--hold` | The fill of the current item. Defaults to signal |
| `--hold-foreground` | Text on it. Defaults to signal-foreground |
| `--hold-soft` | The fill of something large that is current: a row, a card |
| `--hold-stem` | The two stems. Defaults to foreground |
| `--hold-stem-width` | Their width. 3px |
| `--hold-stem-height` | Their height. 100% |
| `--hold-radius` | The corners of the fill. `initial` takes those of what it holds |
| `--hold-glow` | A CSS filter for the stems, such as drop-shadow() |

## Gauge

| Token | What it is for |
| --- | --- |
| `--gauge` | The filled part of a meter. Defaults to signal |
| `--gauge-tip` | Its last 4 pixels: where it is now |
| `--gauge-height` | How thick it is |
| `--gauge-end` | The width of the stems at both ends |
| `--gauge-radius` | Its corners |

## Shape

| Token | What it is for |
| --- | --- |
| `--control-radius` | Buttons and inputs. 62.5rem makes pills |
| `--surface-radius` | Cards, dialogs and menus. Rows inside follow it |
| `--corner` | corner-shape: round, squircle, bevel, notch or scoop |
| `--border-width` | Every border |

## Depth

| Token | What it is for |
| --- | --- |
| `--depth-control` | The shadow of a quiet button. Gone while it is pressed |
| `--depth-fill` | The shadow of a filled button |
| `--depth-surface` | The shadow of a card |
| `--depth-overlay` | The shadow of anything that floats |
| `--sheen-surface` | A background image over cards: light from above |
| `--sheen-fill` | The same over filled buttons |
| `--frost` | A backdrop-filter for what floats, when popover lets something through |
| `--press-shift` | How far a pressed button moves down |
| `--press-scale` | How much a pressed button shrinks |

## Type

| Token | What it is for |
| --- | --- |
| `--font-body` | Text and controls |
| `--font-display` | Headings and large numbers |
| `--font-code` | Code and logs |
| `--display-weight` | Weight of headings |
| `--display-tracking` | Letter spacing of headings |
| `--display-leading` | Line height of the largest headings |
| `--display-stretch` | Width of headings, for fonts with a width axis |
| `--size-display` | The largest heading. size-title, size-heading and size-subheading follow |
| `--size-figure` | Large numbers |
| `--ui-text` | Text in controls, menus and tables. Small text is measured from it |
| `--label-weight` | Weight of buttons and labels |

## Room

| Token | What it is for |
| --- | --- |
| `--spacing` | The unit of all padding and gaps. 0.22rem is dense, 0.28rem is generous |
| `--control-height` | Height of buttons and inputs |

## Motion

| Token | What it is for |
| --- | --- |
| `--duration-fast` | Hover and press |
| `--duration-base` | Menus and small changes |
| `--duration-slow` | Dialogs and sheets |
| `--ease-move` | Things that arrive or leave |
| `--ease-settle` | Things that slide into place: the hold, a switch |
| `--enter-shift` | How far something comes up when it arrives |
| `--enter-scale` | How large it starts. 1 is its own size |
| `--enter-gap` | The time between the items of a list that arrives |

## Texture

| Token | What it is for |
| --- | --- |
| `--canvas` | A background image for the page |
| `--canvas-size` | Its background-size |
| `--card-header` | The fill of card headers. Transparent by default |
| `--card-header-foreground` | Text on it |
| `--card-header-scheme` | `dark` when that fill is dark, so the controls on it use their dark colours |
| `--card-header-pad` | Room below the header text. Set it when card-header has a fill |

## Worked out for you

`success`, `warning`, `info` and `destructive` each get a `-soft` background and a `-text` colour that is readable on it. `signal` gets `signal-soft`.

## What has to be readable

`enqop-livery check` measures these, in light and in dark.

| Text or mark | On | At least |
| --- | --- | --- |
| `foreground` | `background` | 4.5:1 |
| `foreground` | `card` | 4.5:1 |
| `foreground` | `popover` | 4.5:1 |
| `foreground` | `muted` | 4.5:1 |
| `foreground` | `signal-soft` | 4.5:1 |
| `foreground` | `hold-soft` | 4.5:1 |
| `muted-foreground` | `background` | 4.5:1 |
| `muted-foreground` | `card` | 4.5:1 |
| `muted-foreground` | `popover` | 4.5:1 |
| `muted-foreground` | `muted` | 4.5:1 |
| `muted-foreground` | `signal-soft` | 4.5:1 |
| `muted-foreground` | `hold-soft` | 4.5:1 |
| `primary-foreground` | `primary` | 4.5:1 |
| `secondary-foreground` | `secondary` | 4.5:1 |
| `signal-foreground` | `signal` | 4.5:1 |
| `hold-foreground` | `hold` | 4.5:1 |
| `destructive-foreground` | `destructive` | 4.5:1 |
| `link` | `background` | 4.5:1 |
| `link` | `card` | 4.5:1 |
| `success-text` | `background` | 4.5:1 |
| `success-text` | `card` | 4.5:1 |
| `success-text` | `success-soft` | 4.5:1 |
| `warning-text` | `background` | 4.5:1 |
| `warning-text` | `card` | 4.5:1 |
| `warning-text` | `warning-soft` | 4.5:1 |
| `info-text` | `background` | 4.5:1 |
| `info-text` | `card` | 4.5:1 |
| `info-text` | `info-soft` | 4.5:1 |
| `destructive-text` | `background` | 4.5:1 |
| `destructive-text` | `card` | 4.5:1 |
| `destructive-text` | `popover` | 4.5:1 |
| `destructive-text` | `destructive-soft` | 4.5:1 |
| `card-header-foreground` | `card-header` | 4.5:1 |
| `input` | `background` | 3:1 |
| `input` | `card` | 3:1 |
| `input` | `field` | 3:1 |
| `ring` | `background` | 3:1 |
| `ring` | `card` | 3:1 |
| `hold-stem` | `background` | 3:1 |
| `hold-stem` | `card` | 3:1 |
| `hold-stem` | `popover` | 3:1 |
| `grip` | `card` | 3:1 |
| `primary` | `background` | 3:1 |
| `primary` | `card` | 3:1 |
| `destructive` | `card` | 3:1 |
