# Dial

A number on a ring, with the digits in the middle. It can be a gauge or a control.

**Use** for the one value a page is about: a score, a load, a temperature someone sets.

**Avoid** more than two on a page: rows of rings are hard to compare. Use `Meter` for those.

```tsx
import { Dial } from "@/components/ui/dial";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is measured: "Storage used". Read by screen readers. |
| `value` | `number` | **Required.** |
| `min` | `number` | Default: `0`. |
| `max` | `number` | Default: `100`. |
| `step` | `number` | Default: `1`. |
| `unit` | `string` | Set smaller, after the number. Default: `"%"`. |
| `caption` | `React.ReactNode` | A few words under the number. |
| `onValueChange` | `(value: number) => void` | Makes it a control: the end of the ring can be dragged, and the arrow keys work. |
| `look` | `"ring" \| "knob"` | `ring` shows how full something is. `knob` is a metal knob to turn, for a control. Default: `"ring"`. |
| `className` | `string` | Sets the size: `w-56`. Default: `"w-48"`. |

## Examples

### Basic

```tsx
<Dial label="Focus today" value={72} caption="of the day in focus" />
```

### Control

With `onValueChange` the end of the ring can be dragged, and the arrow keys work.

```tsx
function Temperature() {
  const [value, setValue] = React.useState(21);
  return (
    <Dial
      label="Temperature"
      value={value}
      onValueChange={setValue}
      min={10}
      max={30}
      step={0.5}
      unit="°"
      caption={value > 24 ? "Warm" : value < 17 ? "Cool" : "Comfortable"}
      className="w-60"
    />
  );
}
```

### Knob

A metal knob, for a value people set by hand. The mark on it is what they turn.

```tsx
function Heating() {
  const [value, setValue] = React.useState(21);
  return (
    <Dial
      look="knob"
      label="Heating"
      value={value}
      onValueChange={setValue}
      min={10}
      max={30}
      unit="°"
      caption="Living room"
      className="w-64"
    />
  );
}
```
