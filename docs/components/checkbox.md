# Checkbox

One thing that can be on or off, applied when the form is sent.

**Use** for agreeing, for options inside a form and for choosing rows.

**Avoid** it for a setting that takes effect right away: use `Switch`. For several related
options use `CheckboxGroup`.

```tsx
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox";
```

| Prop | Type | |
| --- | --- | --- |
| `checked` | `boolean` | Controls it. Leave it out and use `defaultChecked` when the form reads the value. |
| `defaultChecked` | `boolean` |  |
| `onCheckedChange` | `(checked: boolean) => void` |  |
| `indeterminate` | `boolean` | Shows a dash: some, but not all, of the things below it are chosen. |
| `name` | `string` | The form field's name. |
| `disabled` | `boolean` |  |
| `label` | `React.ReactNode` | **Required.** What being checked means, as a statement: "Email me a weekly summary". |
| `description` | `React.ReactNode` |  |
| `error` | `React.ReactNode` |  |
| `hideLabel` | `boolean` | Hides the label, but not from screen readers. For the first column of a table. |
| `className` | `string` |  |

## CheckboxGroup

Any number of choices from a short list, all visible.

**Use** for up to about eight options. Say so in the `description` if there is a limit.

| Prop | Type | |
| --- | --- | --- |
| `value` | `string[]` | The chosen values. |
| `defaultValue` | `string[]` |  |
| `onValueChange` | `(value: string[]) => void` |  |
| `label` | `React.ReactNode` | **Required.** The question the options answer. |
| `items` | `readonly { value: string; label: string; description?: string; disabled?: boolean }[]` | **Required.** |
| `description` | `React.ReactNode` |  |
| `error` | `React.ReactNode` |  |
| `name` | `string` | The form field's name. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Checkbox label="Email me a weekly summary" description="Sent on Mondays. No other mail." />
```

### States

```tsx
<div className="flex flex-col gap-4">
  <Checkbox label="Off" />
  <Checkbox label="On" defaultChecked />
  <Checkbox label="Some of them" indeterminate />
  <Checkbox label="Not available on this plan" disabled />
  <Checkbox label="I have read the terms" error="Agree to the terms to go on." />
</div>
```

### Group

```tsx
<CheckboxGroup
  label="Tell me about"
  description="Choose as many as you like."
  defaultValue={["incidents"]}
  items={[
    {
      value: "incidents",
      label: "Incidents",
      description: "When something breaks and when it is fixed.",
    },
    { value: "deploys", label: "Deploys" },
    { value: "invoices", label: "Invoices" },
  ]}
/>
```
