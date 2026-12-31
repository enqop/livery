# Select

One choice from a short list, in a popup.

```tsx
<Field label="Region">
  <Select items={[{ value: "eu", label: "Europe" }, { value: "us", label: "United States" }]} />
</Field>
```

**Use** for five to fifteen choices that people know.

**Avoid** it for two to four choices, where `RadioGroup` or `ToggleGroup` shows them all, and
for more than fifteen, where `Combobox` lets people type.

```tsx
import { Select } from "@/components/ui/select";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `readonly Option[] \| readonly OptionGroup[]` | **Required.** The choices, or groups of choices: `[{ value, label }]` or `[{ label, items }]`. |
| `placeholder` | `string` | Shown while nothing is chosen. Default: `"Choose one"`. |
| `value` | `string \| null` |  |
| `defaultValue` | `string \| null` |  |
| `onValueChange` | `(value: string \| null) => void` |  |
| `name` | `string` | The form field's name. |
| `required` | `boolean` |  |
| `disabled` | `boolean` |  |
| `aria-label` | `string` | Only needed outside a `Field`. |
| `size` | `"sm" \| "default"` | Default: `"default"`. |
| `className` | `string` |  |

## Types

```ts
export interface Option {
  value: string;
  label: string;
  /** A second line, for choices that need explaining. */
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface OptionGroup {
  label: string;
  items: Option[];
}
```

## Examples

### Basic

```tsx
<Field label="Region" className="w-72">
  <Select
    items={[
      { value: "fra", label: "Frankfurt" },
      { value: "dub", label: "Dublin" },
      { value: "iad", label: "Virginia" },
      { value: "gru", label: "São Paulo" },
      { value: "nrt", label: "Tokyo", disabled: true },
    ]}
  />
</Field>
```

### Groups

```tsx
<Field label="Machine" className="w-72">
  <Select
    items={[
      {
        label: "Shared",
        items: [
          { value: "nano", label: "Nano", description: "256 MB, for previews" },
          { value: "small", label: "Small", description: "1 GB, for most sites" },
        ],
      },
      {
        label: "Dedicated",
        items: [{ value: "large", label: "Large", description: "8 GB and 4 cores" }],
      },
    ]}
    defaultValue="small"
  />
</Field>
```

### Small

Without a `Field`, in a toolbar, it needs an `aria-label`.

```tsx
<Select
  items={[
    { value: "fra", label: "Frankfurt" },
    { value: "dub", label: "Dublin" },
    { value: "iad", label: "Virginia" },
    { value: "gru", label: "São Paulo" },
    { value: "nrt", label: "Tokyo", disabled: true },
  ]}
  size="sm"
  defaultValue="fra"
  aria-label="Region"
/>
```
