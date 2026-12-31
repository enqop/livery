# Theming

A theme is one CSS block that sets variables. Components only read variables, so a theme can change everything: colour, corners, depth, type, density, motion and texture. The markup stays the same.

There are six themes to copy: `npx shadcn@latest add enqop/livery/theme-dusk`.

| Theme | Looks like | Made for |
| --- | --- | --- |
| `enqop` | White shapes that float, ink green, emerald, and orange on everything you can move | The default. Products people touch |
| `onyx` | Black with one yellow lamp, metal edges, small corners | Tools that are open all night |
| `dusk` | Indigo and peach, pills, round letters, a lot of room | Reading, learning, anything calm |
| `folio` | Warm paper, a serif, thin lines and one red | Writing, portfolios, magazines |
| `enamel` | Mint tiles, ink outlines, buttons that travel, narrow type | Practice, tools with character |
| `relay` | Graphite and hot pink, one cut corner, mono headings, dense | Operations, data, long sessions |

## Try it on your own app

The theme studio runs inside the app you are making. You see your own pages change, not an example. Copy it with `npx shadcn@latest add enqop/livery/theme-studio`.

```tsx
import * as React from "react";

const ThemeStudio = import.meta.env.DEV && React.lazy(() => import("@/components/studio"));

export function App() {
  return (
    <>
      <Pages />
      {ThemeStudio && <React.Suspense><ThemeStudio /></React.Suspense>}
    </>
  );
}
```

In Next.js, write `process.env.NODE_ENV === "development"` instead of `import.meta.env.DEV`, in a client file. Written like this, nothing of the studio ends up in the app you ship.

What you can do in it:

- **Move over the map.** The six themes are places on it: calm on the left, loud on the right, roomy at the top, dense at the bottom. Everything between two themes is a mix of both.
- **Surprise me** makes a theme by chance that belongs together. Keep the colours or the type you like, and roll the rest again.
- **From a picture** reads the colours of a photo, a poster or a screenshot. Drop the file on the panel.
- **Point at something** on your page to see which settings it depends on.
- **Take it home** saves a CSS file and keeps writing to it while you go on. Or copy the CSS, a command, or a link that opens the same theme for someone else.

There is no wrong setting. Text and edges are measured after every change and moved until they can be read.

## Make one with a command

A theme starts with one colour, the one for what is current. Copy the tools first: `npx shadcn@latest add enqop/livery/tools`.

```sh
bun scripts/livery/cli theme moss --signal "#ffb238" --primary "#0b6e4f" --radius 0.8 --depth soft --out src/components/styles/themes/moss.css
bun scripts/livery/cli theme moss --from relay --signal "#0f8a60"
bun scripts/livery/cli theme moss --surprise
```

Import the file after `components/styles/index.css` and put `data-theme="moss"` on `<html>`.

## The recipe

Behind each theme is a short recipe. The CSS is worked out from it, in light and in dark.

```ts
import { createTheme } from "@/components/theme";

const css = createTheme({
  name: "moss",
  signal: "#ffb238",
  primary: "#0b6e4f",
  depth: "soft",
  radius: 0.8,
  hold: "solid",
  display: "newsreader",
  motion: 0.7,
});
```

| Setting | What it does | Values |
| --- | --- | --- |
| `signal` | The colour of what is current or live. The only one you have to give | A colour |
| `primary` | The main action. Left out, it is ink | A colour |
| `grip` | What can be moved by hand. Left out, it follows `hold-edge` | A colour |
| `base`, `tint` | The colour that greys lean to, and how much | A colour, 0 to 1 |
| `day`, `night` | How light the page is by day, how dark by night | 0 to 1 |
| `contrast` | How strong text and edges are. Never less than readable | 0 to 1 |
| `depth`, `lift` | How things stand out from the page, and how far | `flat`, `lit`, `soft`, `hard`; 0 to 1 |
| `glass` | How much shows through menus and bars | 0 to 1 |
| `edges` | Lines around cards | `line`, `ink`, `none` |
| `header` | The top of a card | `plain`, `filled` |
| `canvas` | What is on the page behind everything | `plain`, `light`, `grid`, `dots` |
| `radius`, `corner` | How round, and what kind of corner | 0 to 1; `round`, `squircle`, `bevel`, `scoop`, `tab` |
| `hold` | The fill of the current thing: a soft wash, the signal colour, or ink | `quiet`, `loud`, `solid` |
| `display`, `body`, `code` | Typefaces | A name from the package, or your own `font-family` |
| `weight`, `width`, `scale` | The headings: how heavy, how wide, how large | A number; 0 to 1 for `scale` |
| `density` | How close together | 0 to 1 |
| `motion` | How lively | 0 to 1 |

The CSS file keeps its recipe in one line, `--recipe`. So the studio and the command can open any theme again, also one you made months ago.

## Choose colours that work

- **Primary** can be dark and quiet. In most of our themes it is close to black.
- **Signal** should be bright and far from the primary. If you can't tell them apart at a glance, people can't see where they are.
- A signal close to red gets confused with errors. If you want one, look at a page with an error on it.

## Change a theme by hand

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

`Theme` shows a part of a page in another theme. Popups opened inside it follow. `data-mode="dark"` on any element makes only that part dark.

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
| `hold` | The sign for the current thing. Put it behind a state: `aria-[current]:hold` |
| `hold-list` | On the element around several of them. The hold then slides from one to the next |
| `pressable` | What a button does under a finger |
| `knob`, `grip` | What a hand can hold: the white key of a switch, the ball of a slider |
| `enter`, `enter-list`, `reveal` | How things arrive. See [motion](motion.md) |
| `link` | A link inside running text |
| `page` | Centres a page and gives it side padding |
| `measure` | Keeps a line of text short enough to read |

Don't write `dark:` colours. Tokens switch by themselves.

## Fonts

A theme names its typefaces and imports their files, which are open source and come from [Fontsource](https://fontsource.org). A theme you copy brings them. For one you make, install them: `npm install @fontsource-variable/jost`. For a font of your own, load it in the app and write its name in the recipe or in `--font-display`.

## Check it

```sh
bun scripts/livery/cli check src/components/styles/themes/moss.css
```

It tells you what is missing, which text can't be read on what, and which chart colours look too much alike.
