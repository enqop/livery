# Folder

A folder with its papers looking out. They fan out under a pointer, on focus, and when it is
pressed.

**Use** for a few collections people know by what is inside: projects, albums, saved work.

**Avoid** it for more than about eight, or when people look for a name: use `Table` or a list.

```tsx
import { Folder } from "@/components/ui/folder";
```

| Prop | Type | |
| --- | --- | --- |
| `name` | `string` | **Required.** |
| `note` | `React.ReactNode` | A few words under the name. Default: `the number of items`. |
| `items` | `readonly FolderItem[]` | **Required.** The papers, newest first. The first four are shown. |
| `action` | `React.ReactNode` | One `IconButton` at the end of the front: add, lock, share. |
| `open` | `boolean` | Whether the papers are out, when you control it. |
| `defaultOpen` | `boolean` | Default: `false`. |
| `onOpenChange` | `(open: boolean) => void` |  |
| `className` | `string` | Sets the size: `w-72`. Default: `"w-60"`. |

## Types

```ts
export interface FolderItem {
  /** Written on the paper, and read out. */
  label: string;
  /** A picture, a drawing, a small preview. It fills the paper. */
  media?: React.ReactNode;
  /** Makes the paper a link. */
  href?: string;
}
```

## Examples

### Basic

```tsx
<Folder
  name="Field studies"
  items={[
    { label: "Ridge, 6:04", media: <Cover name="dunes" /> },
    { label: "Low water", media: <Cover name="tide" /> },
    { label: "Orchard rows", media: <Cover name="orchard" /> },
    { label: "First snow", media: <Cover name="snow" /> },
  ]}
  action={<IconButton label="Add to Field studies" icon={<Plus />} variant="default" size="sm" />}
/>
```

### Several

Three beside each other. A paper with an `href` is a link.

```tsx
<div className="flex flex-wrap gap-14">
  <Folder
    name="Field studies"
    items={[
      { label: "Ridge, 6:04", media: <Cover name="dunes" /> },
      { label: "Low water", media: <Cover name="tide" /> },
      { label: "Orchard rows", media: <Cover name="orchard" /> },
      { label: "First snow", media: <Cover name="snow" /> },
    ]}
    action={<IconButton label="Add to Field studies" icon={<Plus />} variant="default" size="sm" />}
    defaultOpen
  />
  <Folder
    name="Proofs"
    note="Locked until Friday"
    items={[
      { label: "Spread 12", media: <Cover name="signal" />, href: "#spread-12" },
      { label: "Spread 14", media: <Cover name="snow" />, href: "#spread-14" },
    ]}
    action={<IconButton label="Unlock Proofs" icon={<Lock />} variant="outline" size="sm" />}
  />
  <Folder
    name="Night reels"
    items={[
      { label: "Neon rain", media: <Cover name="night" /> },
      { label: "Harbour lights", media: <Cover name="dusk" /> },
      { label: "Last tram", media: <Cover name="signal" /> },
    ]}
  />
</div>
```
