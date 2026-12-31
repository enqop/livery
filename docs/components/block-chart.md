# BlockChart

Numbers in two directions as blocks that stand on a floor. The value under the pointer or the
arrow keys is written above it.

```tsx
<BlockChart
  label="Visits by day and hour"
  rows={["Mon", "Tue"]}
  columns={["09:00", "12:00", "15:00"]}
  values={[[120, 340, 210], [90, 410, 260]]}
/>
```

**Use** to show where the peaks are: activity by day and hour, load by region and machine.
Screen readers get the numbers as a table.

**Avoid** it when small differences matter, because a high block hides part of the one behind
it: use `LineChart` or a `Table`. Show one on a page.

```tsx
import { BlockChart } from "@/components/ui/block-chart";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is measured, with its unit: "Visits by day and hour". Shown above the chart. |
| `rows` | `readonly string[]` | **Required.** The names along the right side: days, regions. Up to about 12. |
| `columns` | `readonly string[]` | **Required.** The names along the left side: hours, machines. Up to about 24. |
| `values` | `readonly (readonly number[])[]` | **Required.** One list for each row, with one number for each column. Numbers below zero count as zero. |
| `max` | `number` | The value of a block with the full height. Default: `the largest value`. |
| `limit` | `{ value: number; label: string }` | Blocks above it turn red, and the label says how many there are. |
| `format` | `(value: number) => string` | How a number is written. Default: `(value) => value.toLocaleString("en")`. |
| `rise` | `number` | How high the highest block is, as a number of tiles. Default: `2.4`. |
| `hideLabel` | `boolean` | Hides the label when a heading beside it says the same. The value stays. |

## Examples

### Basic

```tsx
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const hours = Array.from({ length: 12 }, (_, index) => `${String(index * 2).padStart(2, "0")}:00`);

const visits = days.map((_, day) =>
  hours.map((_, slot) => {
    const work = Math.exp(-((slot - 5) ** 2) / 5) * (day < 5 ? 640 : 170);
    const evening = Math.exp(-((slot - 10) ** 2) / 2) * (day < 5 ? 260 : 480);
    return Math.round(24 + work + evening + ((day * 37 + slot * 53) % 70));
  }),
);

<BlockChart label="Visits by day and hour" rows={days} columns={hours} values={visits} />
```

### Limit

Blocks above the limit turn red. When the numbers change, the blocks rise and sink.

```tsx
function Machines() {
  const [fixed, setFixed] = React.useState(false);
  return (
    <div className="flex flex-col items-start gap-4">
      <BlockChart
        className="w-full"
        label="Failed requests by zone and machine"
        rows={["Zone A", "Zone B", "Zone C"]}
        columns={["01", "02", "03", "04", "05", "06"]}
        values={[
          fixed ? [1, 0, 2, 1, 0, 1] : [31, 28, 34, 2, 1, 1],
          fixed ? [0, 1, 1, 0, 2, 0] : [1, 26, 38, 30, 0, 2],
          [1, 0, 2, 1, 1, 0],
        ]}
        max={40}
        limit={{ value: 10, label: "the limit of" }}
        format={(value) => `${value}%`}
      />
      <Button onClick={() => setFixed(!fixed)}>{fixed ? "Break it again" : "Roll back"}</Button>
    </div>
  );
}
```
