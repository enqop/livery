# Separator

A thin line between two groups.

**Use** when space alone doesn't separate them. Try space first.

```tsx
import { Separator } from "@/components/ui/separator";
```

| Prop | Type | |
| --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | Default: `"horizontal"`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<div className="w-72">
  <p>Three lessons left</p>
  <Separator className="my-4" />
  <p>About 25 minutes</p>
</div>
```

### Vertical

```tsx
<div className="type-small flex h-5 items-center gap-3">
  <span>main</span>
  <Separator orientation="vertical" />
  <span>8f2c1a</span>
  <Separator orientation="vertical" />
  <span>41 s</span>
</div>
```
