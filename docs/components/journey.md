# Journey

How far something is on its way between two places. The traveller follows the curve.

**Use** for one thing that moves and that somebody waits for: a flight, a parcel, a release.

**Avoid** it for stages with names (use `Steps`) and for a file or a job (use `Progress`).

```tsx
import { Journey } from "@/components/ui/journey";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is on its way: "Flight to Tokyo". Read by screen readers. |
| `from` | `JourneyPlace` | **Required.** |
| `to` | `JourneyPlace` | **Required.** |
| `value` | `number` | **Required.** How far it is, from 0 to 100. |
| `figure` | `React.ReactNode` | The number people look for: "7h 55m". |
| `caption` | `React.ReactNode` | What the figure is: "until landing". |
| `icon` | `React.ReactNode` | A Lucide icon element that points to the right. It leans with the way. |
| `onValueChange` | `(value: number) => void` | Makes it a control: people can move along the way to look at another moment. |
| `className` | `string` |  |

## Types

```ts
export interface JourneyPlace {
  /** Short: "LIS", "Draft". */
  name: string;
  /** The long form: "Lisbon". */
  note?: string;
}
```

## Examples

### Basic

```tsx
<Journey
  label="Flight to Tokyo"
  from={{ name: "LIS", note: "Lisbon" }}
  to={{ name: "HND", note: "Tokyo" }}
  value={38}
  figure="7h 55m"
  caption="until landing"
  icon={<Plane className="rotate-45 fill-current" />}
/>
```

### Control

With `onValueChange` people can move along the way.

```tsx
function Flight() {
  const [way, setWay] = React.useState(38);
  const left = Math.round((1 - way / 100) * 770);
  return (
    <Journey
      label="Flight to Tokyo"
      from={{ name: "LIS", note: "Lisbon" }}
      to={{ name: "HND", note: "Tokyo" }}
      caption="until landing"
      icon={<Plane className="rotate-45 fill-current" />}
      value={way}
      onValueChange={setWay}
      figure={`${Math.floor(left / 60)}h ${String(left % 60).padStart(2, "0")}m`}
    />
  );
}
```
