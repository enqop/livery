<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".storybook/public/wordmark-dark.svg">
    <img src=".storybook/public/wordmark-light.svg" alt="Enqop UI" height="56">
  </picture>
</h1>

React components that keep their behaviour and change their character. Built on [Base UI](https://base-ui.com) and [Tailwind CSS 4](https://tailwindcss.com), for people and for coding agents.

![The same page in the themes Enqop, Onyx, Dusk, Enamel, Relay and Folio](.github/themes.webp)

That is one page, six times. Only `data-theme` is different.

## Start

```sh
bun add @enqop/ui lucide-react
bunx enqop-ui init --theme dusk
```

`init` imports the styles, writes a section in `AGENTS.md` and installs two skills, so Claude Code, Codex and others know what to do from the first prompt.

```tsx
import { Button, Field, Form, Input } from "@enqop/ui";

<Form onFormSubmit={save}>
  <Field label="Project name" name="name" description="Lowercase letters and hyphens.">
    <Input required />
  </Field>
  <Button type="submit">Create project</Button>
</Form>;
```

[Install](docs/install.md) has the rest: light and dark, routers, and how to do it by hand.

## What is different

**Things have a body.** A switch has a key, a slider has a ball, a row can be picked up. What you can move is orange, and what is current is held. [Principles](docs/principles.md)

**A theme changes everything.** Colour, corners, depth, type, density and motion come from a recipe of a few lines. Give it one colour and it works out the rest, in light and dark, readable every time. [Theming](docs/theming.md)

**You make themes on your own app.** The theme studio runs in your page while you develop. Move over a map of themes, drop a photo on it, point at something to change it, and it writes the CSS file for you.

```tsx
const ThemeStudio = import.meta.env.DEV && React.lazy(() => import("@enqop/ui/studio"));
```

**It moves without a library.** Numbers roll, lists arrive one after another, the hold slides. It is all CSS, it follows the theme, and it stops for people who ask for less. [Motion](docs/motion.md)

**Agents can use it without a long prompt.** The docs ship inside the package, generated from the source. `enqop-ui check` finds colours, controls and sizes that went around the system, and says what to write instead. [For agents](docs/agents.md)

**Accessible in every theme.** Every story runs in six themes, light and dark, with an axe check. Contrast is measured, not guessed.

## Look around

Run the documentation on your computer:

```sh
git clone https://github.com/enqop/ui && cd ui
bun install
bun run dev
```

Then open [localhost:6006](http://localhost:6006). Start with the examples and the theme studio. All components are listed in [docs/index.md](docs/index.md).

## Work on it

[AGENTS.md](AGENTS.md) explains where things are, the commands and the rules, for people too. To add a component, follow [the add-component skill](.agents/skills/add-component/SKILL.md).

## Licence

[MIT](LICENSE). The fonts in `src/styles/fonts` are under the SIL Open Font License, with each licence beside its font.
