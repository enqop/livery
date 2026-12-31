---

name: livery-theme
description: Creates or changes a theme for Livery (copied from enqop/livery with shadcn). Use when a product needs its own identity, brand colours, fonts, dark mode adjustments or a different feel, or when asked to restyle an app that uses Livery without touching its components.
---

# Make a theme for Livery

The goal is that someone who sees two of our products side by side takes them for two different companies, although the components are the same.

A theme is one CSS block with variables. Components never change for a theme. If a theme seems to need a change to a component, a token is missing or you are fighting the system: stop and say so.

## Decide first

Write three words for how the product should feel, and one thing in the real world that feels that way: an enamel sign, a night train, a field notebook. Every choice below follows from that. Without it, themes end up as the default with another accent colour.

Read [theming.md](https://raw.githubusercontent.com/enqop/livery/main/docs/theming.md), and `tokens.md` beside it for the full list.

## Steps

1. Write the recipe. `signal` is the only colour you need: it marks what is current, bright and far from the main action. Use the brand's own colours if there are any. Then decide the settings that carry your three words, and leave the rest out:
   - **Type** does the most: `display` and `body`. Choose a face with a voice, not the usual ones.
   - **The hold**: `quiet` for a soft wash, `loud` for the signal colour, `solid` for ink.
   - **Depth, edges and corners**: one clear idea. Ink edges with hard depth, or no edges with soft depth, or flat with thin lines.
   - **Canvas**: a grid, dots or a light. Quiet enough to forget.
   - **Density and motion**: tools are dense and calm, things for pleasure are roomy and lively.

2. Generate it. The command needs `npx shadcn@latest add enqop/livery/tools` once. Contrast and chart colours come out right:

   ```sh
   bun scripts/livery/cli theme moss --signal "#ffb238" --primary "#0b6e4f" --display newsreader --edges ink --depth hard --out src/components/styles/themes/moss.css
   ```

   `bun scripts/livery/cli theme --help` lists every setting. `--from relay` starts from one of ours. A link or a code from the theme studio works in place of the name.
3. Import the file after `components/styles/index.css` and put `data-theme="moss"` on `<html>`.
4. To change it, run the command on the file: `bun scripts/livery/cli theme src/components/styles/themes/moss.css --radius 0.3`. Keep what you write by hand in a second block with the same selector, so the next run doesn't take it away.
5. Run `bun scripts/livery/cli check src/components/styles/themes/moss.css` and fix what it finds. Change the colour, not the limit.
6. Look at a dense page and at an open one, both in light and in dark.

If a person is there, offer them the theme studio: `import("@/components/studio")`, rendered in development. They choose by eye, and the file it saves is the same kind.

## Limits

- Text needs 4.5:1 and edges 3:1. The check measures it.
- Keep `signal` out of `--chart-1` to `--chart-5`, and away from `--destructive`.
- Name the theme after its character, not after the product. Products get renamed.
- Fonts need a licence that allows embedding. Keep the licence file next to them.
