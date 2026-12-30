# Install

You copy Livery into your project with [shadcn](https://ui.shadcn.com/docs/registry/github). The code is yours from then on: read it, change it, keep it. The GitHub repository is the registry, so there is no package of Livery to install.

It needs React 19.2 and Tailwind CSS 4, and works in Chrome and Edge 123, Safari 17.5, Firefox 120 and everything newer.

## 1. Set up a new project

Start with a React project that has [Tailwind CSS 4](https://tailwindcss.com/docs/installation) and the alias `@/` for its source. Next.js has both. In Vite, [add the alias](https://ui.shadcn.com/docs/installation/vite) in `tsconfig.json`, `tsconfig.app.json` and `vite.config.ts`.

```sh
npx shadcn@latest add enqop/livery/setup
```

This writes `components.json`, which tells shadcn where things go. If your CSS isn't `src/index.css`, write its place in there. Do you use shadcn already? Then skip this step, and take the colours that shadcn wrote out of your CSS, because they win over a theme.

## 2. Copy what you need

One component, with everything it needs:

```sh
npx shadcn@latest add enqop/livery/button
```

Several, or all of them:

```sh
npx shadcn@latest add enqop/livery/card enqop/livery/tabs
npx shadcn@latest add enqop/livery/all
```

| Goes to | What |
| --- | --- |
| `components/ui` | The components, one file for each |
| `components/lib` | Small helpers they share |
| `components/styles` | Tokens, type, motion and themes |

`npx shadcn@latest list enqop/livery` shows everything there is. A component that has the name of one you have asks before it replaces it.

Then import the styles once, in your CSS. Write the path from that file:

```css
@import "tailwindcss";
@import "./components/styles/index.css";
```

Now use it:

```tsx
import { Button } from "@/components/ui/button";

<Button>Save changes</Button>
```

With `all`, one import is enough for everything: `import { Button, Card } from "@/components/ui"`.

## 3. Pick a theme

Without a choice you get Enqop. The others are `theme-onyx`, `theme-dusk`, `theme-folio`, `theme-enamel` and `theme-relay`. A theme brings its typefaces.

```sh
npx shadcn@latest add enqop/livery/theme-dusk
```

```css
@import "tailwindcss";
@import "./components/styles/index.css";
@import "./components/styles/themes/dusk.css";
```

Put its name on `<html>`, so that the first paint is right.

```html
<html data-theme="dusk">
```

The page is light. For dark, add `data-mode="dark"` to `<html>`. To follow the device, add `data-mode="system"`. To let people choose, render `ColorModeButton` and put `colorModeScript` in `<head>`:

```tsx
import { colorModeScript } from "@/components/ui/theme";

<head>
  <script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
</head>
```

In Next.js, add `suppressHydrationWarning` to `<html>`, because the script changes it before React starts.

## 4. Connect your router

Links are plain `<a>` elements until you say otherwise. `Toaster` shows what `toast()` says. Render both once, around the app.

In Next.js, this goes in a client file of its own, because the server can't hand `Link` over:

```tsx
// app/providers.tsx
"use client";

import { LinkProvider, Toaster } from "@/components/ui";
import Link from "next/link";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LinkProvider component={Link}>
      {children}
      <Toaster />
    </LinkProvider>
  );
}
```

React Router and TanStack Router call the address `to`, so pass a wrapper:

```tsx
const RouterLink = ({ href, ...props }) => <Link to={href} {...props} />;
```

Everything else works in server components as it is.

## 5. Update later

Your copy stays as it is until you ask. Run the same command again. First look at what is different, then take it:

```sh
npx shadcn@latest add enqop/livery/button --diff button.tsx
npx shadcn@latest add enqop/livery/button --overwrite
```

`--overwrite` replaces your own changes in those files, so commit before you run it. To stay on one [release](https://github.com/enqop/livery/releases), put its tag behind the name: `enqop/livery/button#v0.4.0`.

## 6. Add the extras

| Command ends with | What you get |
| --- | --- |
| `add enqop/livery/theme-studio` | The [theme studio](theming.md): make a theme on your own pages while you develop |
| `add enqop/livery/tools` | Commands that make a theme and check your code: `bun scripts/livery/cli --help` |
| `add enqop/livery/skills` | Two skills, so [coding agents](agents.md) know how to build with Livery |

## 7. Build something

```tsx
import { AppShell, Button, Field, Form, Input, PageHeader, toast } from "@/components/ui";
import { House } from "lucide-react";

export default function Page() {
  return (
    <AppShell brand="Atlas" currentPath="/" nav={[{ items: [{ label: "Home", href: "/", icon: <House /> }] }]}>
      <PageHeader title="New project" />
      <Form className="max-w-md" onFormSubmit={() => toast.success("Project created")}>
        <Field label="Name" name="name" description="Lowercase letters and hyphens.">
          <Input required pattern="[a-z\-]+" />
        </Field>
        <Button type="submit" className="self-start">Create project</Button>
      </Form>
    </AppShell>
  );
}
```
