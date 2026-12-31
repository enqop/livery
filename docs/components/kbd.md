# Kbd

A keyboard shortcut, written the way the reader's own keyboard writes it.

**Use** beside an action that also has a shortcut. It only shows the keys; listening for
them is up to you.

```tsx
import { Kbd, useIsMac } from "@/components/ui/kbd";
```

| Prop | Type | |
| --- | --- | --- |
| `keys` | `string` | **Required.** Keys joined with `+`. `mod` is ⌘ on Apple devices and Ctrl elsewhere: `"mod+k"`. |

## useIsMac

Whether this is an Apple device. False while rendering on the server.

## Examples

### Basic

```tsx
<Kbd keys="mod+k" />
```

### In text

```tsx
<p>
  Press <Kbd keys="mod+shift+p" /> to open the palette, then <Kbd keys="up" /> <Kbd keys="down" />{" "}
  to move and <Kbd keys="enter" /> to choose.
</p>
```
