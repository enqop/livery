# RollingNumber

A number whose digits roll to their new place when it changes.

**Use** for one number that changes while someone looks at it: a counter, a total, a result.
`Stat` and `Dial` have it built in.

**Avoid** it in tables and in text, and for numbers that change more than once a second. A
page where everything rolls can't be read.

```tsx
import { RollingNumber } from "@/components/ui/rolling-number";
```

| Prop | Type | |
| --- | --- | --- |
| `value` | `number \| string` | **Required.** A number, or one that is already written: `"18,240"`. |
| `format` | `(value: number) => string` | How a number is written. Default: `the reader's own way: 18,240 or 18.240`. |

## Examples

### Basic

```tsx
<RollingNumber value={18240} />
```

### Changing

Only the digits that change move. A screen reader hears the number, not the digits.

```tsx
function Counter() {
  const [seats, setSeats] = React.useState(8);
  const price = seats * 12;
  return (
    <div className="flex w-72 flex-col gap-5">
      <p className="type-display" data-testid="price">
        <RollingNumber value={price} format={(value) => `$${value.toLocaleString("en-US")}`} />
      </p>
      <div className="flex gap-2.5">
        <Button variant="outline" onClick={() => setSeats((n) => Math.max(1, n - 1))}>
          One seat less
        </Button>
        <Button onClick={() => setSeats((n) => n + 1)}>One more</Button>
      </div>
    </div>
  );
}
```
