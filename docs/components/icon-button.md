# IconButton

A square button with an icon and no visible text. Its `label` is required.

**Use** for actions people repeat and whose icon is widely known: close, copy, search, more.

**Avoid** it when the icon needs explaining. A `Button` with text is faster to understand.

```tsx
import { IconButton } from "@/components/ui/icon-button";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What it does: "Copy link". Read by screen readers and shown as a tooltip. |
| `icon` | `React.ReactNode` | **Required.** A Lucide icon element. |
| `size` | `"sm" \| "default"` | Default: `"default"`. |
| `tooltip` | `TooltipProps["side"] \| false` | Where the tooltip opens. `false` turns it off. Default: `"top"`. |
| `shortcut` | `string` | A keyboard shortcut to show in the tooltip, such as `"mod+c"`. |
| `variant` | `` | Default: `"ghost"`. |

## Examples

### Basic

```tsx
<IconButton label="Copy link" icon={<Copy />} shortcut="mod+c" />
```

### Toolbar

Actions people repeat all day, in a place where text would not fit.

```tsx
<div className="surface flex items-center gap-0.5 p-1.5" role="toolbar" aria-label="Formatting">
  <IconButton size="sm" label="Bold" icon={<Bold />} shortcut="mod+b" />
  <IconButton size="sm" label="Italic" icon={<Italic />} shortcut="mod+i" />
  <IconButton size="sm" label="Link" icon={<Link2 />} shortcut="mod+k" />
  <IconButton size="sm" label="List" icon={<List />} />
</div>
```

### Variants

```tsx
<div className="flex gap-3">
  <IconButton label="More" icon={<Ellipsis />} />
  <IconButton label="Edit" icon={<Pencil />} variant="outline" />
  <IconButton label="Duplicate" icon={<Copy />} variant="secondary" />
  <IconButton label="Delete" icon={<Trash2 />} variant="destructive" />
</div>
```
