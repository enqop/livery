# Tooltip

Names a control when someone hovers or focuses it.

**Use** to add a shortcut or a few words to a control that already has a name.

**Avoid** it for anything people need in order to go on: touch screens don't show it. Put
that text on the page, or use `Popover`. `IconButton` already has one.

```tsx
import { Tooltip } from "@/components/ui/tooltip";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** A few words. No links or buttons: people can't reach them. |
| `children` | `React.ReactElement` | **Required.** The control being explained. It has to be focusable and accept a ref. |
| `shortcut` | `string` | A keyboard shortcut to show after the label, such as `"mod+k"`. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | Default: `"top"`. |
| `delay` | `number` | Milliseconds before it opens. Default: `400`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Tooltip label="Runs the tests first" shortcut="mod+enter">
  <Button>Deploy</Button>
</Tooltip>
```
