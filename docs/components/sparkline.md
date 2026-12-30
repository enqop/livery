# Sparkline

The shape of a number over time, small enough to sit beside it.

**Use** inside a `Stat` or a table cell. The dot marks the latest value.

**Avoid** it when people need to read exact values. Draw a chart with axes instead, with the
colours `chart-1` to `chart-5`.

```tsx
import { Sparkline } from "@/components/ui/sparkline";
```

| Prop | Type | |
| --- | --- | --- |
| `values` | `number[]` | **Required.** At least two numbers, oldest first. |
| `label` | `string` | **Required.** What the line shows, in words: "Requests over the last hour, rising from 40 to 120". |
| `domain` | `[min: number, max: number]` | Fixes the bottom and the top of the scale. The default is the data's own range. |

## Examples

### Basic

```tsx
<Sparkline
  values={[40, 44, 41, 52, 60, 58, 71, 96, 120]}
  label="Requests over the last hour, rising from 40 to 120"
/>
```
