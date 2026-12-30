# Switch

A setting that takes effect the moment it is switched.

**Use** in settings and toolbars, and say with `toast` or in place if saving fails.

**Avoid** it in a form with a save button: use `Checkbox`.

```tsx
import { Switch } from "@/components/ui/switch";
```

| Prop | Type | |
| --- | --- | --- |
| `checked` | `boolean` |  |
| `defaultChecked` | `boolean` |  |
| `onCheckedChange` | `(checked: boolean) => void` |  |
| `disabled` | `boolean` |  |
| `label` | `React.ReactNode` | **Required.** What is on when the switch is on: "Email alerts". Not "Turn on email alerts". |
| `description` | `React.ReactNode` |  |
| `position` | `"start" \| "end"` | `end` puts the switch at the far side, for a list of settings. Default: `"start"`. |
| `hideLabel` | `boolean` | Hides the label, but not from screen readers. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Switch label="Deploy previews" description="A site for every pull request." />
```

### Settings

Put the switches at the far side when there are several, so they line up.

```tsx
<div className="surface w-[min(28rem,88vw)] divide-y divide-separator px-5 *:py-4">
  <Switch
    position="end"
    defaultChecked
    label="Email alerts"
    description="When a check fails twice in a row."
  />
  <Switch position="end" label="Phone calls" description="Only for the person on call." />
  <Switch
    position="end"
    disabled
    label="Slack messages"
    description="Connect Slack to turn this on."
  />
</div>
```
