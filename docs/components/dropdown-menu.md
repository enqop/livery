# DropdownMenu

A list of actions behind one button.

```tsx
<DropdownMenu>
  <DropdownMenuTrigger render={<IconButton label="More" icon={<Ellipsis />} />} />
  <DropdownMenuContent align="end">
    <DropdownMenuItem icon={<Pencil />} shortcut="mod+e" onClick={rename}>Rename</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem icon={<Trash2 />} variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

**Use** for the less common actions on something. Keep the common ones visible beside it. Put
the destructive one last, after a separator.

**Avoid** it to choose a value: use `Select`.

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLink, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuSub, ContextMenu } from "@/components/ui/dropdown-menu";
```

| Prop | Type | |
| --- | --- | --- |
| `open` | `boolean` | Whether it is open, when you control it. |
| `defaultOpen` | `boolean` |  |
| `onOpenChange` | `(open: boolean) => void` |  |

## DropdownMenuTrigger

Opens the menu. Pass the button as `render`.

## DropdownMenuContent

The list.

| Prop | Type | |
| --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | Default: `"bottom"`. |
| `align` | `"start" \| "center" \| "end"` | Default: `"start"`. |
| `className` | `string` |  |

## DropdownMenuItem

One action.

| Prop | Type | |
| --- | --- | --- |
| `icon` | `React.ReactNode` |  |
| `shortcut` | `string` | Shown at the end, such as `"mod+e"`. Listening for it is up to you. |
| `variant` | `"default" \| "destructive"` | Default: `"default"`. |
| `onClick` | `React.MouseEventHandler<HTMLElement>` |  |
| `disabled` | `boolean` |  |
| `className` | `string` |  |

## DropdownMenuLink

A destination in the menu. It is a real link.

| Prop | Type | |
| --- | --- | --- |
| `href` | `string` | **Required.** |
| `icon` | `React.ReactNode` |  |
| `className` | `string` |  |

## DropdownMenuCheckboxItem

Something in the menu that can be on or off. The menu stays open.

| Prop | Type | |
| --- | --- | --- |
| `checked` | `boolean` |  |
| `onCheckedChange` | `(checked: boolean) => void` |  |
| `className` | `string` |  |

## DropdownMenuRadioGroup

Holds `DropdownMenuRadioItem`s, of which one is chosen.

## DropdownMenuRadioItem

One choice in a `DropdownMenuRadioGroup`.

| Prop | Type | |
| --- | --- | --- |
| `value` | `string` | **Required.** |
| `className` | `string` |  |

## DropdownMenuGroup

Items that belong together, under a title.

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** A title above the group. |
| `className` | `string` |  |

## DropdownMenuSeparator

A line between groups.

## DropdownMenuSub

A menu inside the menu. One level is enough.

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** The item that opens the second menu. |
| `icon` | `React.ReactNode` |  |
| `children` | `React.ReactNode` | **Required.** |

## ContextMenu

The same kind of menu, opened with a right click or a long press.

**Use** as a shortcut in dense tools. Everything in it has to be reachable another way too,
because nothing shows that it exists.

| Prop | Type | |
| --- | --- | --- |
| `children` | `React.ReactNode` | **Required.** The area that listens for a right click or a long press. |
| `menu` | `React.ReactNode` | **Required.** `DropdownMenuItem`s and the other parts of a dropdown menu. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<DropdownMenu>
  <DropdownMenuTrigger
    render={<IconButton label="More actions" icon={<Ellipsis />} variant="outline" />}
  />
  <DropdownMenuContent>
    <DropdownMenuItem icon={<Pencil />} shortcut="mod+e" onClick={rename}>
      Rename
    </DropdownMenuItem>
    <DropdownMenuItem icon={<Copy />} shortcut="mod+d">
      Duplicate
    </DropdownMenuItem>
    <DropdownMenuSub icon={<FolderInput />} label="Move to">
      <DropdownMenuItem>Archive</DropdownMenuItem>
      <DropdownMenuItem>Client work</DropdownMenuItem>
      <DropdownMenuItem>Experiments</DropdownMenuItem>
    </DropdownMenuSub>
    <DropdownMenuLink icon={<ExternalLink />} href="#site">
      Open the site
    </DropdownMenuLink>
    <DropdownMenuSeparator />
    <DropdownMenuItem icon={<Trash2 />} variant="destructive">
      Delete
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Choices

Settings that stay open while people try them.

```tsx
function ViewOptions() {
  const [columns, setColumns] = React.useState({ owner: true, region: false, cost: true });
  const [sort, setSort] = React.useState("name");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline">
            <SlidersHorizontal /> View <ChevronDown />
          </Button>
        }
      />
      <DropdownMenuContent>
        <DropdownMenuGroup label="Columns">
          {(["owner", "region", "cost"] as const).map((column) => (
            <DropdownMenuCheckboxItem
              key={column}
              checked={columns[column]}
              onCheckedChange={(checked) => setColumns({ ...columns, [column]: checked })}
            >
              {{ owner: "Owner", region: "Region", cost: "Monthly cost" }[column]}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup label="Sort by">
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="updated">Last change</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

### Right click

The same parts, opened with a right click or a long press.

```tsx
<ContextMenu
  className="flex h-36 w-80 items-center justify-center rounded-surface border border-input border-dashed text-muted-foreground"
  menu={
    <>
      <DropdownMenuItem icon={<Copy />}>Copy path</DropdownMenuItem>
      <DropdownMenuItem icon={<Pencil />}>Rename</DropdownMenuItem>
    </>
  }
>
  Right click in here
</ContextMenu>
```
