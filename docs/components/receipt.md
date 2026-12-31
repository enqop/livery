# Receipt

What was paid, on paper that comes out of a slot line by line.

**Use** right after somebody pays or orders, where the result deserves a moment.

**Avoid** it for old invoices and long lists: use `Table`.

```tsx
import { Receipt } from "@/components/ui/receipt";
```

| Prop | Type | |
| --- | --- | --- |
| `title` | `string` | **Required.** |
| `note` | `React.ReactNode` | A date, a number. |
| `lines` | `readonly ReceiptLine[]` | **Required.** |
| `total` | `string` | **Required.** Already written out: "$49.50". |
| `totalLabel` | `string` | Default: `"Total"`. |
| `code` | `string` | A reference people may need later. It is printed with bars above it. |
| `onTake` | `() => void` | Lets people tear it off, by pulling or with a button. Called when it is gone. |
| `takeLabel` | `string` | Default: `"Tear it off"`. |
| `className` | `string` |  |

## Types

```ts
export interface ReceiptLine {
  label: string;
  /** Already written out: "$18.00". */
  amount: string;
  /** How many. Shown before the label. */
  count?: number;
}
```

## Examples

### Basic

```tsx
<Receipt
  title="Night Kitchen"
  note="Table 9, 22:14"
  lines={[
    { count: 2, label: "Miso ramen", amount: "28.00" },
    { count: 1, label: "Gyoza, six", amount: "8.50" },
    { count: 2, label: "Yuzu soda", amount: "9.00" },
    { count: 1, label: "Black sesame ice", amount: "4.00" },
  ]}
  total="49.50"
  code="NK-2214-09"
/>
```

### Tear

With `onTake` the paper can be pulled off, or torn off with the button.

```tsx
function Printer() {
  const [there, setThere] = React.useState(true);
  return (
    <div className="flex min-h-120 flex-col items-center">
      {there ? (
        <Receipt
          title="Night Kitchen"
          note="Table 9, 22:14"
          lines={[
            { count: 2, label: "Miso ramen", amount: "28.00" },
            { count: 1, label: "Gyoza, six", amount: "8.50" },
            { count: 2, label: "Yuzu soda", amount: "9.00" },
            { count: 1, label: "Black sesame ice", amount: "4.00" },
          ]}
          total="49.50"
          code="NK-2214-09"
          onTake={() => setThere(false)}
        />
      ) : (
        <Button onClick={() => setThere(true)}>Print another</Button>
      )}
    </div>
  );
}
```
