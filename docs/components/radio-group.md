# RadioGroup

One choice from two to five, all visible.

**Use** `variant="card"` when each option has a description or a price. Preselect the option
most people want, if there is one.

**Avoid** it for more than five options: use `Select`. To switch between views use
`ToggleGroup` or `Tabs`.

```tsx
import { RadioGroup } from "@/components/ui/radio-group";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** The question the options answer. |
| `items` | `readonly RadioItem[]` | **Required.** |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onValueChange` | `(value: string) => void` |  |
| `name` | `string` | The form field's name. |
| `description` | `React.ReactNode` |  |
| `error` | `React.ReactNode` |  |
| `variant` | `"list" \| "card"` | `card` gives each option a box, for choices that need comparing. Default: `"list"`. |
| `hideLabel` | `boolean` | Hides the label, but not from screen readers. |
| `className` | `string` |  |

## Types

```ts
export interface RadioItem {
  value: string;
  label: string;
  description?: string;
  /** Shown at the end of a card: a price, a badge. Only for `variant="card"`. */
  trailing?: React.ReactNode;
  disabled?: boolean;
}
```

## Examples

### Basic

```tsx
<RadioGroup
  label="Who can see this?"
  defaultValue="team"
  items={[
    { value: "me", label: "Only me" },
    { value: "team", label: "My team" },
    { value: "link", label: "Anyone with the link" },
  ]}
/>
```

### Cards

For choices people compare before they decide.

```tsx
<RadioGroup
  label="Plan"
  defaultValue="pro"
  items={[
    {
      value: "free",
      label: "Free",
      description: "One project, seven days of logs.",
      trailing: "$0",
    },
    {
      value: "pro",
      label: "Pro",
      description: "Ten projects, thirty days of logs.",
      trailing: "$12",
    },
    {
      value: "team",
      label: "Team",
      description: "Shared projects and an audit log.",
      trailing: <Badge>Soon</Badge>,
      disabled: true,
    },
  ]}
  variant="card"
/>
```
