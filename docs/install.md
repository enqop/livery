# Install

Livery needs React 19.2 and Tailwind CSS 4. It works in Chrome and Edge 123, Safari 17.5, Firefox 120 and everything newer.

## 1. Add the package

```sh
bun add @enqop/livery lucide-react
```

## 2. Set up the project

```sh
bunx enqop-livery init --theme dusk
```

This adds the styles to the CSS file that imports Tailwind, writes a section in `AGENTS.md` and installs two skills for coding agents. Leave `--theme` out to start with Enqop, and add `--no-agents` to skip the last two. You can run it again at any time: it only changes what is missing.

By hand, the CSS file looks like this:

```css
@import "tailwindcss";
@import "@enqop/livery/styles.css";
@import "@enqop/livery/themes/dusk.css";
```

## 3. Name the theme

Put it on `<html>`, so that the first paint is right. Without it you get Enqop.

```html
<html data-theme="dusk">
```

The page is light. For dark, add `data-mode="dark"` to `<html>`. To follow the device, add `data-mode="system"`. To let people choose, render `ColorModeButton` and put `colorModeScript` in `<head>`:

```tsx
import { colorModeScript } from "@enqop/livery";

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

import { LinkProvider, Toaster } from "@enqop/livery";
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

## 5. Make it yours

Render the [theme studio](theming.md) in your app while you develop. It changes the page you are looking at and saves the result to a file.

## 6. Build something

```tsx
import { AppShell, Button, Field, Form, Input, PageHeader, toast } from "@enqop/livery";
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
