# LinkProvider

Makes every link that Livery renders use your router's link component.
Without it, links are plain `<a>` elements and navigation reloads the page.

**Use** once, near the root of an app that has a client-side router.

- Next.js: pass `Link` from `next/link`, in a file that starts with `"use client"`.
- React Router: pass a wrapper that maps `href` to `to`.

```tsx
import { LinkProvider, useLink } from "@/components/ui/provider";
```

| Prop | Type | |
| --- | --- | --- |
| `component` | `React.ElementType< React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string } >` | **Required.** Your router's link. It receives `href` and the usual anchor props. |
| `children` | `React.ReactNode` | **Required.** |

## useLink

The link component set by `LinkProvider`, or `"a"`.

## Types

```ts
export type LinkComponent = React.ElementType<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
>;
```
