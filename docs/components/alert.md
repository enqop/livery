# Alert

A message that stays on the page until its cause is gone.

**Use** to say what happened and what to do next, right above the part of the page it is
about. `destructive` alerts are announced to screen readers as soon as they appear.

**Avoid** it to confirm something the reader just did: use `toast`. For one wrong field use
the `error` of `Field`.

```tsx
import { Alert } from "@/components/ui/alert";
```

| Prop | Type | |
| --- | --- | --- |
| `tone` | `keyof typeof tones` | Default: `"info"`. |
| `title` | `React.ReactNode` | **Required.** What happened, in one sentence. |
| `action` | `React.ReactNode` | One way forward: a `Button` with `size="sm"` or a link. |
| `icon` | `React.ReactNode` | Replaces the tone's icon. |

## Examples

### Basic

```tsx
<Alert
  tone="warning"
  title="Your card expires this month"
  action={
    <Button size="sm" variant="outline">
      Update card
    </Button>
  }
>
  Add a new one before 30 April to keep your projects online.
</Alert>
```

### Tones

```tsx
<div className="flex w-[min(38rem,90vw)] flex-col gap-3">
  <Alert title="Backups run at 04:00 from today on" />
  <Alert tone="success" title="Your domain is connected">
    It can take an hour until everyone sees it.
  </Alert>
  <Alert tone="warning" title="You have used 90% of your build minutes" />
  <Alert tone="destructive" title="The last three payments failed">
    The bank refused the card ending in 4410.
  </Alert>
</div>
```
