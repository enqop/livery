# Slider

A number chosen by feel, on a line between two ends.

**Use** when the effect can be seen while dragging: volume, zoom, a filter.

**Avoid** it when the exact number matters: use `NumberField`.

```tsx
import { Slider } from "@/components/ui/slider";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** What is being set. |
| `value` | `number` |  |
| `defaultValue` | `number` |  |
| `onValueChange` | `(value: number) => void` |  |
| `onValueCommitted` | `(value: number) => void` | Called once, when the thumb is let go. Use it to save. |
| `min` | `number` | Default: `0`. |
| `max` | `number` | Default: `100`. |
| `step` | `number` | Default: `1`. |
| `format` | `(value: number) => string` | How the number is written: `(value) => \`${value} px\``. Default: `String`. |
| `name` | `string` |  |
| `disabled` | `boolean` |  |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Slider
  label="Playback speed"
  defaultValue={1}
  min={0.5}
  max={2}
  step={0.25}
  format={(value) => `${value}×`}
/>
```

### Live effect

The effect follows the thumb.

```tsx
function TextSize() {
  const [size, setSize] = React.useState(18);
  return (
    <div className="flex flex-col gap-5">
      <Slider
        label="Text size"
        value={size}
        onValueChange={setSize}
        min={14}
        max={28}
        format={(v) => `${v} px`}
      />
      <p style={{ fontSize: size }} className="leading-relaxed">
        Read at the size that suits you.
      </p>
    </div>
  );
}
```
