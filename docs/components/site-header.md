# SiteHeader

The bar at the top of a website: the name, the main pages and one or two actions. On a phone
the links move into a sheet.

**Use** for public sites, documentation and learning platforms.

**Avoid** it for tools people work in all day: `AppShell` leaves more room for the work.

```tsx
import { SiteHeader, isCurrent } from "@/components/ui/site-header";
```

| Prop | Type | |
| --- | --- | --- |
| `brand` | `React.ReactNode` | **Required.** The product's name or logo. It links to `homeHref`. |
| `homeHref` | `string` | Default: `"/"`. |
| `nav` | `NavLink[]` | Up to about six destinations. Default: `[]`. |
| `currentPath` | `string` | The address of the current page, such as `usePathname()`. Marks its link. |
| `actions` | `React.ReactNode` | Buttons at the end: sign in, `ColorModeButton`. |

## isCurrent

Whether `href` is the page at `path`, or a parent of it.

## Types

```ts
export interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
  /** A count or a `Badge` at the end. Shown in `AppShell`. */
  badge?: React.ReactNode;
}
```

## Examples

### Basic

```tsx
<SiteHeader
  brand={<EnqopWordmark />}
  currentPath="/writing"
  nav={[
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
  ]}
  actions={
    <>
      <ColorModeButton />
      <ButtonLink href="#contact" size="sm">
        Get in touch
      </ButtonLink>
    </>
  }
/>
```

### Phone

On a phone the links move into a sheet.

```tsx
<SiteHeader
  brand={<EnqopWordmark />}
  currentPath="/writing"
  nav={[
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
  ]}
  actions={
    <>
      <ColorModeButton />
      <ButtonLink href="#contact" size="sm">
        Get in touch
      </ButtonLink>
    </>
  }
/>
```
