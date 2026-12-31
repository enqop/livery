# Table

Many records with the same facts, to compare or to scan.

```tsx
<Table label="Services">
  <TableHeader>
    <TableRow>
      <TableHead>Service</TableHead>
      <TableHead align="end" sort="descending" onSort={…}>p95</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow selected>
      <TableCell>checkout</TableCell>
      <TableCell align="end">212 ms</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

**Use** `align="end"` for numbers, in the head and in the cells. The first column names the
record. On a narrow screen the table scrolls sideways inside its own frame.

**Avoid** it for layout and for a single record (use `DescriptionList`).

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui/table";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** Names the table for screen readers, and the scroll area around it. |
| `stickyHeader` | `boolean` | Keeps the header visible while the table scrolls. Give `containerClassName` a max height. |
| `containerClassName` | `string` |  |

## TableHeader

The row of headings.

## TableBody

The records.

## TableRow

One record, or the headings.

| Prop | Type | |
| --- | --- | --- |
| `selected` | `boolean` | Marks the row as chosen or current. |

## TableHead

The heading of a column. With `sort` and `onSort` it can be pressed to sort by it.

| Prop | Type | |
| --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | Default: `"start"`. |
| `sort` | `"ascending" \| "descending" \| "none"` | The current order of this column. Set it on every column that can be sorted. |
| `onSort` | `() => void` | Called when the heading is pressed. |

## TableCell

One fact. Use the first cell for the name of the record.

| Prop | Type | |
| --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | Default: `"start"`. |

## TableCaption

A sentence about the whole table, below it.

## Examples

### Basic

```tsx
const services = [
  {
    name: "checkout",
    state: "Degraded",
    tone: "warning",
    p95: 842,
    errors: 2.1,
    load: [20, 22, 21, 30, 48, 61, 70],
  },
  {
    name: "catalog",
    state: "Healthy",
    tone: "success",
    p95: 96,
    errors: 0.02,
    load: [40, 42, 38, 41, 44, 40, 43],
  },
  {
    name: "accounts",
    state: "Healthy",
    tone: "success",
    p95: 121,
    errors: 0.05,
    load: [12, 14, 13, 16, 15, 14, 15],
  },
  {
    name: "mailer",
    state: "Paused",
    tone: "neutral",
    p95: 310,
    errors: 0,
    load: [9, 8, 6, 3, 1, 0, 0],
  },
] as const;

function Services() {
  const [by, setBy] = React.useState<"p95" | "errors">("p95");
  const [down, setDown] = React.useState(true);
  const rows = services.toSorted((a, b) => (down ? b[by] - a[by] : a[by] - b[by]));
  const sorted = (column: "p95" | "errors") => ({
    sort:
      by === column ? (down ? ("descending" as const) : ("ascending" as const)) : ("none" as const),
    onSort: () => (by === column ? setDown(!down) : setBy(column)),
  });
  return (
    <Card className="w-[min(46rem,90vw)]">
      <Table label="Services">
        <TableHeader>
          <TableRow>
            <TableHead>Service</TableHead>
            <TableHead>State</TableHead>
            <TableHead align="end" {...sorted("p95")}>
              p95
            </TableHead>
            <TableHead align="end" {...sorted("errors")}>
              Errors
            </TableHead>
            <TableHead className="w-36">Last hour</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>
                <Badge tone={row.tone} dot>
                  {row.state}
                </Badge>
              </TableCell>
              <TableCell align="end">{row.p95} ms</TableCell>
              <TableCell align="end">{row.errors}%</TableCell>
              <TableCell>
                <Sparkline
                  values={[...row.load]}
                  label={`Requests to ${row.name} in the last hour`}
                  className="h-6"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
```

### Selection

```tsx
// `services` is the same as above.

function Selectable() {
  const [chosen, setChosen] = React.useState<string[]>(["catalog"]);
  const [page, setPage] = React.useState(1);
  const all = chosen.length === services.length;
  return (
    <Card className="w-[min(34rem,90vw)]">
      <Table label="Services">
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                hideLabel
                label="Choose all"
                checked={all}
                indeterminate={!all && chosen.length > 0}
                onCheckedChange={(checked) =>
                  setChosen(checked ? services.map((service) => service.name) : [])
                }
              />
            </TableHead>
            <TableHead>Service</TableHead>
            <TableHead align="end">p95</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {services.map((service) => (
            <TableRow key={service.name} selected={chosen.includes(service.name)}>
              <TableCell>
                <Checkbox
                  hideLabel
                  label={`Choose ${service.name}`}
                  checked={chosen.includes(service.name)}
                  onCheckedChange={(checked) =>
                    setChosen(
                      checked
                        ? [...chosen, service.name]
                        : chosen.filter((name) => name !== service.name),
                    )
                  }
                />
              </TableCell>
              <TableCell className="font-medium">{service.name}</TableCell>
              <TableCell align="end">{service.p95} ms</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="border-separator border-t px-4 py-2.5">
        <Pagination page={page} pageSize={4} total={28} onPageChange={setPage} noun="services" />
      </div>
    </Card>
  );
}
```
