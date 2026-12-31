# ToggleGroup

One choice from two to five short options, in one row. It takes effect right away.

**Use** to change how the same content is shown: day, week or month; list or board.

**Avoid** it to move between different content: use `Tabs`. In a form use `RadioGroup`.

```tsx
import { ToggleGroup } from "@/components/ui/toggle-group";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is being chosen: "View", "Period". Read by screen readers, not shown. |
| `items` | `readonly ToggleItem[]` | **Required.** |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onValueChange` | `(value: string) => void` |  |
| `size` | `"sm" \| "default"` | Default: `"default"`. |
| `disabled` | `boolean` |  |
| `className` | `string` |  |

## Types

```ts
export interface ToggleItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  /** Shows only the icon. The label is still read out. */
  hideLabel?: boolean;
  disabled?: boolean;
}
```

## Examples

### Basic

```tsx
<ToggleGroup
  label="Period"
  defaultValue="week"
  items={[
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
/>
```

### With icons

```tsx
<div className="flex flex-wrap items-center gap-4">
  <ToggleGroup
    label="View"
    defaultValue="list"
    items={[
      { value: "list", label: "List", icon: <List /> },
      { value: "board", label: "Board", icon: <Columns3 /> },
    ]}
  />
  <ToggleGroup
    label="Alignment"
    size="sm"
    defaultValue="left"
    items={[
      { value: "left", label: "Left", icon: <AlignLeft />, hideLabel: true },
      { value: "center", label: "Center", icon: <AlignCenter />, hideLabel: true },
      { value: "right", label: "Right", icon: <AlignRight />, hideLabel: true },
    ]}
  />
</div>
```
