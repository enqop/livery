<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/wordmark-dark.svg">
    <img src=".github/wordmark-light.svg" alt="Livery" height="60">
  </picture>
</h1>

**Livery is a design system for React: the same parts, in the look of your product.** Buttons, forms, menus, charts and more, 67 pages of components, built on [Base UI](https://base-ui.com) and [Tailwind CSS 4](https://tailwindcss.com). For people and for coding agents.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/components-dark.webp">
  <img src=".github/components-light.webp" alt="A page made of Livery components: a player, a dial, a dock, a slider and a switch">
</picture>

## Start

Copy a component into your project with [shadcn](https://ui.shadcn.com). The code is yours, and there is no package to install.

```sh
npx shadcn@latest add enqop/livery/setup       # once, in a new project
npx shadcn@latest add enqop/livery/button      # one component, or `all`
npx shadcn@latest add enqop/livery/theme-dusk  # a theme
```

Import the styles in your CSS, and put `data-theme="dusk"` on `<html>`:

```css
@import "tailwindcss";
@import "./components/styles/index.css";
@import "./components/styles/themes/dusk.css";
```

```tsx
import { Button } from "@/components/ui/button";

<Button>Create project</Button>;
```

[Install](docs/install.md) has the rest: a new project step by step, light and dark, routers, and how to update later.

## What is different

**Things have a body.** A switch has a key, a slider has a ball, a row can be picked up. What you can move is orange, and what is current is held. [Principles](docs/principles.md)

**A theme changes everything.** Colour, corners, depth, type, density and motion come from a recipe of a few lines. Give it one colour and it works out the rest, in light and dark, readable every time. [Theming](docs/theming.md)

![The same page in the themes Enqop, Onyx, Dusk, Enamel, Relay and Folio](.github/themes.webp)

That is one page, six times. Only `data-theme` is different.

**You make themes on your own app.** The theme studio runs in your page while you develop. Move over a map of themes, drop a photo on it, point at something to change it, and it writes the CSS file for you.

```tsx
const ThemeStudio = import.meta.env.DEV && React.lazy(() => import("@/components/studio"));
```

**It moves without a library.** Numbers roll, lists arrive one after another, the hold slides. It is all CSS, it follows the theme, and it stops for people who ask for less. [Motion](docs/motion.md)

**Agents can use it without a long prompt.** `npx shadcn@latest add enqop/livery/skills` teaches them. The docs are generated from the source, and a check finds colours, controls and sizes that went around the system, and says what to write instead. [For agents](docs/agents.md)

**Accessible in every theme.** Every story runs in six themes, light and dark, with an axe check. Contrast is measured, not guessed.

## Look around

Run the documentation on your computer:

```sh
git clone https://github.com/enqop/livery && cd livery
bun install
bun run dev
```

Then open [localhost:6006](http://localhost:6006). Start with the examples and the theme studio. All components are listed in [docs/index.md](docs/index.md).

## Work on it

[AGENTS.md](AGENTS.md) explains where things are, the commands and the rules, for people too. To add a component, follow [the add-component skill](.agents/skills/add-component/SKILL.md).

## Licence

[MIT](LICENSE). The typefaces come from [Fontsource](https://fontsource.org), under the SIL Open Font License.
