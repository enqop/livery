# LineChart

How numbers change over time, with exact values under the pointer or the arrow keys.

```tsx
<LineChart
  label="Response time in ms"
  x={["14:00", "14:05", "14:10"]}
  series={[{ name: "p95", values: [180, 212, 640] }]}
  limit={{ value: 500, label: "Objective" }}
  events={[{ at: 1, label: "Deploy 8f2c1a" }]}
/>
```

**Use** for one to five series that share a unit. Screen readers get the numbers as a table.

**Avoid** two units in one chart: draw two charts, one above the other. For the shape of one
number without a scale use `Sparkline`. For a few amounts to compare use a `Table` with `Meter`s.

```tsx
import { LineChart } from "@/components/ui/line-chart";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is measured, with its unit: "Response time in ms". Shown above the chart. |
| `x` | `string[]` | **Required.** The label of each position, oldest first: times or dates. |
| `series` | `ChartSeries[]` | **Required.** Up to five lines on the same scale. |
| `format` | `(value: number) => string` | How a number is written in the tooltip and on the scale. Default: `(value) => value.toLocaleString("en")`. |
| `limit` | `{ value: number; label: string }` | A line people compare with: an objective, a quota. |
| `events` | `{ at: number; label: string }[]` | Things that happened, by their position in `x`. Default: `[]`. |
| `min` | `number` | Fixes the bottom of the scale. Default: `0`. |
| `height` | `string` | The height of the plot in CSS units. Default: `"13rem"`. |
| `hideLabel` | `boolean` | Hides the label above the chart when a heading beside it says the same. |

## Types

```ts
export interface ChartSeries {
  name: string;
  /** One number for each label in `x`. `null` leaves a gap. */
  values: (number | null)[];
  /**
   * Which of the theme's five chart colours it has. Set it when series can be filtered, so the ones
   * that stay keep their colour. The default is its position.
   */
  color?: 1 | 2 | 3 | 4 | 5;
}
```

## Examples

### Basic

```tsx
const x = Array.from(
  { length: 25 },
  (_, index) => `${14 + Math.floor(index / 12)}:${String((index % 12) * 5).padStart(2, "0")}`,
);

const p95 = [
  182, 178, 190, 185, 181, 194, 188, 183, 197, 190, 186, 192, 201, 260, 410, 640, 890, 1020, 980,
  760, 520, 340, 240, 205, 192,
];

<LineChart
  label="Response time in ms"
  x={x}
  series={[{ name: "p95", values: p95 }]}
  limit={{ value: 500, label: "Objective" }}
  events={[{ at: 13, label: "Deploy 8f2c1a" }]}
/>
```

### Several series

The colours stay apart for colour-blind readers, and the names are written out too.

```tsx
// `x` is the same as above.

// `p95` is the same as above.

<LineChart
  label="Requests per second"
  x={x}
  series={[
    {
      name: "Frankfurt",
      values: p95.map((_, i) => Math.round(420 + Math.sin(i / 3) * 60 + i * 4)),
    },
    { name: "Virginia", values: p95.map((_, i) => Math.round(310 + Math.cos(i / 4) * 50 - i * 2)) },
    { name: "São Paulo", values: p95.map((_, i) => Math.round(150 + Math.sin(i / 2) * 30)) },
    {
      name: "Tokyo",
      values: p95.map((_, i) => (i > 9 && i < 13 ? null : Math.round(230 + Math.sin(i / 5) * 40))),
    },
    { name: "Sydney", values: p95.map((_, i) => Math.round(70 + Math.cos(i / 2) * 18)) },
  ]}
  events={[]}
/>
```
