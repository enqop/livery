# Theming

A theme is one CSS block that sets variables. Components only ever read variables, so a theme can change everything: colour, corners, depth, type, density, motion and texture. The markup stays the same.

Four themes come with the package.

| Theme | Looks like | Made for |
| --- | --- | --- |
| `enqop` | Black and lamp yellow, aubergine ink in light, square type, soft square corners | The default, and Enqop's own site |
| `dusk` | Indigo and peach, pills, round geometric type, a lot of room | Reading, learning, anything calm |
| `enamel` | Mint tiles, ink outlines, buttons that travel, condensed type | Practice, tools with character |
| `relay` | Graphite and hot pink, one cut corner, mono headings, dense | Operations, data, long sessions |

## Make your own

You need two colours: one for the main action and one for what is current. The rest is worked out from them, in light and in dark, and it always passes contrast.

```sh
bunx enqop-ui theme moss --primary "#0b6e4f" --signal "#ffb238" --shape round --depth soft --out src/styles/moss.css
```

The theme studio in the documentation does the same with a live preview. So does code:

```ts
import { createTheme } from "@enqop/ui/theme";

const css = createTheme({ name: "moss", primary: "#0b6e4f", signal: "#ffb238", shape: "round" });
```

Import the file after `@enqop/ui/styles.css` and put `data-theme="moss"` on `<html>`.

Then open the file and make it yours. The generator gives you a sound start. The character comes from what you change by hand: a typeface with a voice, a texture on the page, stems that are thicker or shorter.

## Choose two colours that work

- **Primary** can be dark and quiet. In three of the four themes it is close to black or a deep blue.
- **Signal** should be bright and far from the primary. If you can't tell them apart at a glance, people can't see where they are.
- A signal close to red gets confused with errors. If you want one, move `--destructive` further away.

## Change a theme a little

Set the tokens you want on the same selector, after the import. Everything else stays.

```css
[data-theme="dusk"] {
  --surface-radius: 0.75rem;
  --font-display: "Your Font", sans-serif;
}
```

Use the token names from [tokens](tokens.md). Colours are written `light-dark(light, dark)`, so one block covers both modes. Put a condition around a block that sets colours, or your build tool may rewrite them for older browsers, and a dark section on a light page won't be dark:

```css
@supports (color: light-dark(white, black)) {
  [data-theme="dusk"] {
    --signal: light-dark(#ffb08d, #ff9e73);
  }
}
```

## Two themes on one page

`Theme` shows a part of a page in another theme. Popups opened inside it follow.

```tsx
<Theme name="relay" mode="dark">
  <ProductPreview />
</Theme>
```

## Use tokens in your own markup

Every token is a Tailwind class: `bg-card`, `text-muted-foreground`, `border-input`, `rounded-surface`, `shadow-overlay`. Type has whole styles: `type-display`, `type-title`, `type-heading`, `type-subheading`, `type-lead`, `type-body`, `type-small`, `type-label`, `type-caption` and `type-figure`.

| Class | What it does |
| --- | --- |
| `surface` | Border, corners, fill and shadow of a card |
| `hold` | The block between two stems. Put it behind a state: `aria-[current]:hold` |
| `pressable` | What a button does under a finger |
| `link` | A link inside running text |
| `page` | Centres a page and gives it side padding |
| `measure` | Keeps a line of text short enough to read |

Don't write `dark:` colours. Tokens switch by themselves.

## Fonts

The files in `@enqop/ui/themes/` bring their own fonts, which are open source and part of the package. A theme you make doesn't: load your fonts yourself, for example with Fontsource or `next/font`, and name them in `--font-body` and `--font-display`.

## Check it

```sh
bunx enqop-ui check src/styles/moss.css
```

It tells you what is missing, which text can't be read on what, and which chart colours look too much alike.
