# ActionButton

A button that turns into its own result: it closes to a ring while it works, and opens again
with the answer.

**Use** for one short action whose result has no other place to show: copy, send, save.

**Avoid** it when the result shows on the page anyway, and for work that takes longer than a
few seconds: use `Button` with `loading`, and `Progress`.

```tsx
import { ActionButton } from "@/components/ui/action-button";
```

| Prop | Type | |
| --- | --- | --- |
| `onAction` | `() => unknown` | **Required.** The work. The button waits for the promise and then says how it went. |
| `done` | `string` | **Required.** What it says when that worked: "Copied". |
| `failed` | `string` | What it says when it didn't. Default: `"Didn't work"`. |
| `size` | `"sm" \| "default" \| "lg"` | Default: `"default"`. |

## Examples

### Basic

```tsx
const later = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

<ActionButton onAction={() => later(600)} done="Copied">
  <>
    <Copy /> Copy code
  </>
</ActionButton>
```

### Failed

When the promise fails, the button says so and can be pressed again.

```tsx
// `later` is the same as above.

<ActionButton
  onAction={() => later(500).then(() => Promise.reject(new Error("Offline")))}
  done="Sent"
  failed="Not sent"
  variant="outline"
>
  <>
    <Send /> Send
  </>
</ActionButton>
```
