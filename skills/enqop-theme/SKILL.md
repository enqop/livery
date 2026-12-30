---

name: enqop-theme
description: Creates or changes a theme for Enqop UI (@enqop/ui). Use when a product needs its own identity, brand colours, fonts, dark mode adjustments or a different feel, or when asked to restyle an app that uses @enqop/ui without touching its components.
---

# Make a theme for Enqop UI

The goal is that someone who sees two of our products side by side takes them for two different companies, although the components are the same.

A theme is one CSS block with variables. Components never change for a theme. If a theme seems to need a change to a component, a token is missing or you are fighting the system: stop and say so.

## Decide first

Write three words for how the product should feel, and one thing in the real world that feels that way: an enamel sign, a night train, a field notebook. Every choice below follows from that. Without it, themes end up as the default with another accent colour.

Read `node_modules/@enqop/ui/docs/theming.md`, and `tokens.md` beside it for the full list.

## Steps

1. Pick two colours. `primary` is for the main action and can be nearly black. `signal` marks what is current: bright, and far from the primary. Use the brand's own colours if there are any.
2. Generate the start. Contrast and chart colours come out right:

   ```sh
   npx enqop-ui theme moss --primary "#0b6e4f" --signal "#ffb238" --shape round --depth soft --density regular --out src/styles/moss.css
   ```

3. Import the file after `@enqop/ui/styles.css` and put `data-theme="moss"` on `<html>`.
4. Now give it its character by hand:
   - **Type** does the most. Set `--font-display` and `--font-body` to open fonts that you load in the app, then tune `--display-weight`, `--display-tracking`, `--display-leading` and `--display-stretch`. Choose a face with a voice, not the usual ones.
   - **The hold**: how thick and how tall the stems are, how round the block is.
   - **Depth and corners**: one clear idea. Hard shadows with ink outlines, or no shadow at all.
   - **Texture**: `--canvas` for a paper, a grid or a light in one corner. Quiet enough to forget.
5. Run `npx enqop-ui check src/styles/moss.css` and fix what it finds. Change the colour, not the limit.
6. Look at a dense page and at an open one, both in light and in dark. Dark is not light turned around: lower the chroma of large areas and keep the signal bright.

## Limits

- Text needs 4.5:1 and edges 3:1. The check measures it.
- Keep `signal` out of `--chart-1` to `--chart-5`, and away from `--destructive`.
- Name the theme after its character, not after the product. Products get renamed.
- Fonts need a licence that allows embedding. Keep the licence file next to them.
