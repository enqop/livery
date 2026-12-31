# Spinner

A dot travelling between two stems. It takes the size and colour of the text around it.

**Use** for a wait of one to ten seconds with no known length.

**Avoid** it when you know how far along the work is (use `Progress`), when you know what
the result will look like (use `Skeleton`), and inside `Button` (use its `loading` prop).

```tsx
import { Spinner } from "@/components/ui/spinner";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string \| null` | What is happening, for screen readers. Pass `null` when text beside it already says so. Default: `"Loading"`. |

## Examples

### Basic

```tsx
<Spinner label="Loading results" />
```

### With text

It takes the size and the colour of the text.

```tsx
<p role="status" className="flex items-center gap-2.5 text-muted-foreground">
  <Spinner label={null} /> Looking for a free machine
</p>
```
