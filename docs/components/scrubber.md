# Scrubber

A way through something long: a recording, a day, a history. The bars rise around the handle.

**Use** when the position matters more than the number, and moving it shows something at once.

**Avoid** it for an ordinary setting: use `Slider`.

```tsx
import { Scrubber } from "@/components/ui/scrubber";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is moved through: "Position in the recording". Read by screen readers. |
| `value` | `number` | **Required.** |
| `onValueChange` | `(value: number) => void` |  |
| `min` | `number` | Default: `0`. |
| `max` | `number` | Default: `100`. |
| `step` | `number` | Default: `1`. |
| `levels` | `readonly number[]` | The height of each bar from 0 to 1, such as the loudness of a sound. Left out, it is a ruler. Default: `Array.from({ length: 41 }, (_, index) => (index % 5 === 0 ? 0.62 : 0.4))`. |
| `format` | `(value: number) => string` | How the value is read out: `(value) => \`${value} seconds\``. Default: `String`. |
| `disabled` | `boolean` |  |
| `className` | `string` |  |

## Examples

### Basic

```tsx
function Ruler() {
  const [value, setValue] = React.useState(38);
  return <Scrubber label="Position in the day" value={value} onValueChange={setValue} />;
}
```

### Recording

With `levels` it shows a sound.

```tsx
const levels = Array.from({ length: 56 }, (_, i) =>
  Math.abs(Math.sin(i * 0.42) * 0.5 + Math.sin(i * 1.7) * 0.3 + Math.sin(i * 0.09) * 0.2),
);

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function Recording() {
  const [value, setValue] = React.useState(74);
  return (
    <div className="flex flex-col gap-2">
      <Scrubber
        label="Position in the recording"
        value={value}
        onValueChange={setValue}
        max={192}
        levels={levels}
        format={clock}
      />
      <p className="type-caption flex justify-between text-muted-foreground">
        <span>{clock(value)}</span>
        <span>{clock(192)}</span>
      </p>
    </div>
  );
}
```
