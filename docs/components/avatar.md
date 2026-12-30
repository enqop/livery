# Avatar

A person's picture, or their initials.

**Use** next to the person's name or in a list of people.

```tsx
import { Avatar } from "@/components/ui/avatar";
```

| Prop | Type | |
| --- | --- | --- |
| `name` | `string` | **Required.** The person's name. Shown as initials until the picture has loaded. |
| `src` | `string` |  |
| `size` | `"sm" \| "default" \| "lg"` | Default: `"default"`. |
| `decorative` | `boolean` | Set it when the name is written right beside the avatar, so it isn't read twice. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Avatar name="Ada Lovelace" />
```

### Sizes

```tsx
<div className="flex items-center gap-4">
  <Avatar name="Inés Duarte" size="sm" />
  <Avatar name="Yuki Mori" />
  <Avatar name="Sam Okafor" size="lg" />
</div>
```

### With name

With the name beside it, the avatar is decoration.

```tsx
<div className="flex items-center gap-3">
  <Avatar name="Inés Duarte" decorative />
  <div>
    <p className="type-label">Inés Duarte</p>
    <p className="type-caption text-muted-foreground">Platform</p>
  </div>
</div>
```
