# Dock

The main places of an app as icons on a floating bar. The current one is held, and the hold
slides to the next.

**Use** for three to six places everybody knows by their icon, at the bottom of a phone or on
top of a canvas.

**Avoid** it for more places, or for ones that need a word: use `AppShell`.

```tsx
import { Dock } from "@/components/ui/dock";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `readonly DockItem[]` | **Required.** Three to six places. |
| `currentPath` | `string` | The address of the current page, such as `usePathname()`. |
| `onNavigate` | `(href: string, event: React.MouseEvent<HTMLAnchorElement>) => void` | Called on every press. Call `event.preventDefault()` to go there yourself. |
| `label` | `string` | Default: `"Main"`. |
| `className` | `string` |  |

## Types

```ts
export interface DockItem {
  /** Read out, and shown as a tooltip. */
  label: string;
  href: string;
  /** A Lucide icon element. */
  icon: React.ReactNode;
}
```

## Examples

### Basic

```tsx
const items = [
  { label: "Home", href: "/", icon: <House /> },
  { label: "Library", href: "/library", icon: <Library /> },
  { label: "Search", href: "/search", icon: <Search /> },
  { label: "Profile", href: "/profile", icon: <UserRound /> },
  { label: "Settings", href: "/settings", icon: <Settings /> },
];

function Places() {
  const [path, setPath] = React.useState("/library");
  return (
    <Dock
      items={items}
      currentPath={path}
      onNavigate={(href, event) => {
        event.preventDefault();
        setPath(href);
      }}
    />
  );
}
```
