# CommandPalette

Every page and action of the app, found by typing. Opens with ⌘K or Ctrl K.

```tsx
<CommandPalette
  groups={[{ label: "Pages", items: [{ label: "Deploys", icon: <Rocket />, onSelect: () => router.push("/deploys") }] }]}
/>
```

**Use** in apps people open every day. Add `keywords` for the words your users say instead of
yours. Everything in it has to be reachable without it too.

```tsx
import { CommandPalette } from "@/components/ui/command-palette";
```

| Prop | Type | |
| --- | --- | --- |
| `groups` | `CommandGroup[]` | **Required.** |
| `open` | `boolean` | Leave it out and the palette opens by itself with `hotkey`. |
| `onOpenChange` | `(open: boolean) => void` |  |
| `hotkey` | `string \| null` | The key that opens it together with ⌘ or Ctrl. `null` turns it off. Default: `"k"`. |
| `placeholder` | `string` | Default: `"Search or jump to"`. |
| `emptyText` | `string` | Default: `"Nothing matches"`. |

## Types

```ts
export interface CommandItem {
  label: string;
  icon?: React.ReactNode;
  /** Set at the end of the row in a quieter colour: a path, a project. */
  hint?: string;
  shortcut?: string;
  /** Other words people may type for it. */
  keywords?: string[];
  onSelect: () => void;
}

export interface CommandGroup {
  label: string;
  items: CommandItem[];
}
```

## Examples

### Basic

```tsx
function Palette() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Search /> Search <Kbd keys="mod+k" className="-me-1" />
      </Button>
      <CommandPalette
        groups={[
          {
            label: "Pages",
            items: [
              { label: "Overview", icon: <House />, hint: "Atlas", onSelect: fn() },
              {
                label: "Deploys",
                icon: <Rocket />,
                hint: "Atlas",
                keywords: ["releases", "versions"],
                onSelect: fn(),
              },
              {
                label: "Traffic",
                icon: <Activity />,
                hint: "Atlas",
                keywords: ["requests", "analytics"],
                onSelect: fn(),
              },
              {
                label: "Settings",
                icon: <Settings />,
                hint: "Atlas",
                shortcut: "mod+,",
                onSelect: fn(),
              },
            ],
          },
          {
            label: "Actions",
            items: [
              {
                label: "Deploy the main branch",
                icon: <Rocket />,
                shortcut: "mod+enter",
                onSelect: deploy,
              },
              { label: "Write a new post", icon: <FilePlus2 />, onSelect: fn() },
              {
                label: "Switch to dark mode",
                icon: <Moon />,
                keywords: ["theme", "night"],
                onSelect: fn(),
              },
              {
                label: "Read the documentation",
                icon: <BookOpen />,
                keywords: ["help"],
                onSelect: fn(),
              },
              { label: "Sign out", icon: <LogOut />, keywords: ["log out"], onSelect: fn() },
            ],
          },
        ]}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
```
