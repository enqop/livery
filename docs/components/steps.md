# Steps

How far along someone is in a sequence with a known number of steps.

**Use** `list` for a setup or a checkout with three to six steps, and `bar` for lessons and
longer sequences, where only the position matters.

**Avoid** it when the order is free: use `Tabs`.

```tsx
import { Steps } from "@/components/ui/steps";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `{ label: string; href?: string }[]` | **Required.** The steps in order. With `href`, finished steps can be visited again. |
| `current` | `number` | **Required.** The position of the current step, counted from 0. |
| `variant` | `"bar" \| "list"` | `bar` is a thin row for the top of a lesson. `list` names every step. Default: `"list"`. |
| `label` | `string` | What the steps lead through. Default: `"Progress"`. |

## Examples

### Basic

```tsx
<Steps
  current={1}
  items={[
    { label: "Account", href: "#account" },
    { label: "Repository", href: "#repo" },
    { label: "First deploy" },
  ]}
/>
```

### Bar

A row for the top of a lesson. Finished parts can be visited again.

```tsx
function Lesson() {
  const [current, setCurrent] = React.useState(3);
  const items = Array.from({ length: 9 }, (_, index) => ({
    label: `Part ${index + 1}`,
    href: `#part-${index + 1}`,
  }));
  return (
    <div className="flex w-[min(34rem,88vw)] flex-col gap-6">
      <Steps variant="bar" label="Lesson" current={current} items={items} />
      <div className="flex justify-between">
        <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button disabled={current === items.length - 1} onClick={() => setCurrent(current + 1)}>
          Continue
        </Button>
      </div>
    </div>
  );
}
```
