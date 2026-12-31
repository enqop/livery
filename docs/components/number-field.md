# NumberField

A number that can be typed or changed one step at a time.

**Use** inside `Field`, for amounts people adjust: seats, replicas, minutes. Set `min`,
`max` and `step`. `format` takes `Intl.NumberFormat` options, such as a currency.

**Avoid** it for digits that aren't an amount, such as a postcode or a card number: use
`Input` with `inputMode="numeric"`.

```tsx
import { NumberField } from "@/components/ui/number-field";
```

| Prop | Type | |
| --- | --- | --- |
| `value` | `number \| null` |  |
| `defaultValue` | `number` |  |
| `onValueChange` | `(value: number \| null) => void` |  |
| `min` | `number` |  |
| `max` | `number` |  |
| `step` | `number` | Default: `1`. |
| `format` | `Intl.NumberFormatOptions` | `Intl.NumberFormat` options: `{ style: "currency", currency: "USD" }`. |
| `name` | `string` | The form field's name. |
| `disabled` | `boolean` |  |
| `placeholder` | `string` |  |
| `aria-label` | `string` | Only needed outside a `Field`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Field label="Seats" description="Up to 20. You can change this later.">
  <NumberField defaultValue={3} min={1} max={20} />
</Field>
```

### Currency

```tsx
<Field label="Monthly limit" description="We pause the service when it is reached.">
  <NumberField
    defaultValue={250}
    min={0}
    max={5000}
    step={50}
    format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
    className="w-52"
  />
</Field>
```
