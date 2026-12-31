# Stat

One number that matters, with its name and its direction.

**Use** two to four side by side, for the numbers someone opens this page to check. Always
say what the change is compared with.

**Avoid** it for numbers nobody acts on. Put those in a `Table` or a `DescriptionList`.

```tsx
import { Stat } from "@/components/ui/stat";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** What is measured: "Requests per second". |
| `value` | `React.ReactNode` | **Required.** |
| `unit` | `React.ReactNode` | Set smaller, right after the value: "ms", "%". |
| `change` | `string` | The change against the period named in `note`: `"+12%"` or `"-3"`. The sign picks the arrow. |
| `trend` | `"good" \| "bad" \| "neutral"` | Whether that change is good news. More errors is `bad`, more visitors is `good`. Default: `"neutral"`. |
| `note` | `React.ReactNode` | What the number is compared with, or what it covers. |
| `chart` | `React.ReactNode` | A `Sparkline` or a `Meter` under the number. |

## Examples

### Basic

```tsx
<Stat
  label="Median response"
  value="84"
  unit="ms"
  change="-12%"
  trend="good"
  note="since last week"
/>
```

### Row

The numbers someone opens this page to check, side by side.

```tsx
<Card className="w-[min(56rem,92vw)]">
  <CardContent className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
    <Stat
      label="Readers this week"
      value="18,240"
      change="+9%"
      trend="good"
      note="than the week before"
      chart={
        <Sparkline
          values={[11, 12, 12, 14, 13, 16, 18]}
          label="Readers per week, rising from 11,000 to 18,240"
        />
      }
    />
    <Stat
      label="Failed payments"
      value="37"
      change="+14"
      trend="bad"
      note="than yesterday"
      chart={
        <Sparkline
          values={[9, 12, 8, 14, 11, 23, 37]}
          label="Failed payments per day, rising from 9 to 37"
        />
      }
    />
    <Stat
      label="Storage"
      value="68"
      unit="GB"
      note="full in about 40 days"
      chart={<Meter hideLabel label="Storage used" value={68} limit={90} />}
    />
  </CardContent>
</Card>
```
