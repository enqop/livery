# Meter

How full something is right now, between two stems.

**Use** for amounts that go up and down: disk space, connections, an error budget. Set
`limit` when there is a point at which someone should act.

**Avoid** it for work that moves toward an end: use `Progress`.

```tsx
import { Meter } from "@enqop/ui";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** What is measured. |
| `value` | `number` | **Required.** |
| `min` | `number` | Default: `0`. |
| `max` | `number` | Default: `100`. |
| `limit` | `number` | The value from which it is a problem. Drawn as a mark; past it the bar turns red. |
| `danger` | `"above" \| "below"` | Whether trouble is `above` or `below` the limit. Default: `"above"`. |
| `format` | `(value: number) => string` | How the number is written: `(value) => \`${value} of 200\``. The default is a percentage. |
| `hideLabel` | `boolean` | Hides the label and the number, but not from screen readers. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Meter label="Disk" value={64} limit={90} />
```

### Past the limit

```tsx
<Meter label="Disk" value={94} limit={90} />
```

### Below the limit

Here a low number is the problem.

```tsx
<Meter label="Error budget left" value={12} limit={20} danger="below" />
```
