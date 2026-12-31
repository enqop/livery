# Badge

A short status or category beside the thing it describes.

**Use** one or two words, and the same word for the same state everywhere. Keep `signal` for
what is live or current, one per view.

**Avoid** it as a button or a decoration. If every row has the same badge, remove it.

```tsx
import { Badge } from "@/components/ui/badge";
```

| Prop | Type | |
| --- | --- | --- |
| `tone` | `"neutral" \| "signal" \| "success" \| "warning" \| "info" \| "destructive"` | What the status means, not which colour it should be. Default: `"neutral"`. |
| `dot` | `boolean` | Puts a round mark before the text. Use it for states that change by themselves. |

## Types

```ts
export type Tone = "neutral" | "signal" | "success" | "warning" | "info" | "destructive";
```

## Examples

### Basic

```tsx
<Badge>Draft</Badge>
```

### Tones

```tsx
<div className="flex flex-wrap gap-2.5">
  <Badge>Draft</Badge>
  <Badge tone="signal">Live now</Badge>
  <Badge tone="success">Paid</Badge>
  <Badge tone="warning">Expires soon</Badge>
  <Badge tone="info">In review</Badge>
  <Badge tone="destructive">Failed</Badge>
</div>
```

### With dot

For states that change by themselves.

```tsx
<div className="flex flex-wrap gap-2.5">
  <Badge tone="success" dot>
    Healthy
  </Badge>
  <Badge tone="warning" dot>
    Degraded
  </Badge>
  <Badge tone="destructive" dot>
    Down
  </Badge>
</div>
```
