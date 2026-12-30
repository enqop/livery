# AppShell

The frame of a tool: navigation at the side, work in the middle. On a phone the navigation
moves into a sheet.

```tsx
<AppShell
  brand="Atlas"
  currentPath={pathname}
  nav={[{ items: [{ label: "Overview", href: "/", icon: <House /> }] }]}
>
  <PageHeader title="Overview" />
  …
</AppShell>
```

**Use** for apps with more than about five sections, used for longer than a moment.

**Avoid** it for websites: use `SiteHeader`.

```tsx
import { AppShell } from "@/components/ui/app-shell";
```

| Prop | Type | |
| --- | --- | --- |
| `brand` | `React.ReactNode` | **Required.** The product's name or logo. It links to `homeHref`. |
| `foldable` | `boolean` | Lets people fold the sidebar to a rail of icons. Give every link an icon. |
| `defaultFolded` | `boolean` | Default: `false`. |
| `onFoldedChange` | `(folded: boolean) => void` | Called when it is folded or unfolded, to remember it. |
| `homeHref` | `string` | Default: `"/"`. |
| `nav` | `NavGroup[]` | **Required.** |
| `currentPath` | `string` | The address of the current page, such as `usePathname()`. Marks its link. |
| `sidebarTop` | `React.ReactNode \| ((folded: boolean) => React.ReactNode)` | Right under the brand: a search button, a project switcher. On a rail it is hidden, unless you pass a function that returns a small version. |
| `sidebarFooter` | `React.ReactNode \| ((folded: boolean) => React.ReactNode)` | At the bottom of the sidebar: the signed-in person, `ColorModeButton`. On a rail it is hidden, unless you pass a function that returns a small version. |
| `children` | `React.ReactNode` | **Required.** The page. Start it with a `PageHeader`. |
| `className` | `string` |  |

## Types

```ts
export interface NavGroup {
  /** A title above the links. Leave it out for the first group. */
  label?: string;
  items: NavLink[];
}
```

## Examples

### Basic

```tsx
<AppShell
  brand="Atlas"
  currentPath="/deploys"
  nav={[
    {
      items: [
        { label: "Overview", href: "/", icon: <House /> },
        { label: "Deploys", href: "/deploys", icon: <Rocket />, badge: 3 },
        { label: "Traffic", href: "/traffic", icon: <Activity /> },
      ],
    },
    {
      label: "Workspace",
      items: [
        { label: "People", href: "/people", icon: <Users /> },
        { label: "Billing", href: "/billing", icon: <CreditCard /> },
        { label: "Settings", href: "/settings", icon: <Settings /> },
      ],
    },
  ]}
  sidebarTop={
    <Button
      variant="outline"
      size="sm"
      className="w-full justify-start font-normal text-muted-foreground"
    >
      <Search /> Search <Kbd keys="mod+k" className="ms-auto" />
    </Button>
  }
  sidebarFooter={
    <div className="flex items-center gap-2.5 px-2">
      <Avatar name="Inés Duarte" size="sm" decorative />
      <span className="type-small flex-1 truncate">Inés Duarte</span>
      <ColorModeButton size="sm" />
    </div>
  }
>
  <>
    <PageHeader
      title="Deploys"
      description="Every version of the site, newest first."
      actions={
        <Button>
          <Plus /> New deploy
        </Button>
      }
    />
    <Empty
      icon={<Rocket />}
      title="No deploys yet"
      description="Push to the main branch and the first one appears here."
      action={<Button variant="outline">Connect a repository</Button>}
      className="rounded-surface border border-input border-dashed"
    />
  </>
</AppShell>
```

### Phone

The navigation moves behind a menu button.

```tsx
<AppShell
  brand="Atlas"
  currentPath="/deploys"
  nav={[
    {
      items: [
        { label: "Overview", href: "/", icon: <House /> },
        { label: "Deploys", href: "/deploys", icon: <Rocket />, badge: 3 },
        { label: "Traffic", href: "/traffic", icon: <Activity /> },
      ],
    },
    {
      label: "Workspace",
      items: [
        { label: "People", href: "/people", icon: <Users /> },
        { label: "Billing", href: "/billing", icon: <CreditCard /> },
        { label: "Settings", href: "/settings", icon: <Settings /> },
      ],
    },
  ]}
  sidebarTop={
    <Button
      variant="outline"
      size="sm"
      className="w-full justify-start font-normal text-muted-foreground"
    >
      <Search /> Search <Kbd keys="mod+k" className="ms-auto" />
    </Button>
  }
  sidebarFooter={
    <div className="flex items-center gap-2.5 px-2">
      <Avatar name="Inés Duarte" size="sm" decorative />
      <span className="type-small flex-1 truncate">Inés Duarte</span>
      <ColorModeButton size="sm" />
    </div>
  }
>
  <>
    <PageHeader
      title="Deploys"
      description="Every version of the site, newest first."
      actions={
        <Button>
          <Plus /> New deploy
        </Button>
      }
    />
    <Empty
      icon={<Rocket />}
      title="No deploys yet"
      description="Push to the main branch and the first one appears here."
      action={<Button variant="outline">Connect a repository</Button>}
      className="rounded-surface border border-input border-dashed"
    />
  </>
</AppShell>
```

### Foldable

`foldable` adds a button that folds the sidebar to a rail of icons.

```tsx
<AppShell
  brand="Atlas"
  currentPath="/deploys"
  nav={[
    {
      items: [
        { label: "Overview", href: "/", icon: <House /> },
        { label: "Deploys", href: "/deploys", icon: <Rocket />, badge: 3 },
        { label: "Traffic", href: "/traffic", icon: <Activity /> },
      ],
    },
    {
      label: "Workspace",
      items: [
        { label: "People", href: "/people", icon: <Users /> },
        { label: "Billing", href: "/billing", icon: <CreditCard /> },
        { label: "Settings", href: "/settings", icon: <Settings /> },
      ],
    },
  ]}
  sidebarTop={
    <Button
      variant="outline"
      size="sm"
      className="w-full justify-start font-normal text-muted-foreground"
    >
      <Search /> Search <Kbd keys="mod+k" className="ms-auto" />
    </Button>
  }
  sidebarFooter={
    <div className="flex items-center gap-2.5 px-2">
      <Avatar name="Inés Duarte" size="sm" decorative />
      <span className="type-small flex-1 truncate">Inés Duarte</span>
      <ColorModeButton size="sm" />
    </div>
  }
  foldable
  defaultFolded
>
  <>
    <PageHeader
      title="Deploys"
      description="Every version of the site, newest first."
      actions={
        <Button>
          <Plus /> New deploy
        </Button>
      }
    />
    <Empty
      icon={<Rocket />}
      title="No deploys yet"
      description="Push to the main branch and the first one appears here."
      action={<Button variant="outline">Connect a repository</Button>}
      className="rounded-surface border border-input border-dashed"
    />
  </>
</AppShell>
```
