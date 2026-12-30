# Progress

How far a task has come.

**Use** for work that takes longer than a few seconds and has an end: an upload, an import,
a course. Pass `value={null}` until the length is known.

```tsx
import { Progress } from "@/components/ui/meter";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** What is being done: "Uploading 3 files". |
| `value` | `number \| null` | **Required.** 0 to `max`, or `null` while the length is unknown. |
| `max` | `number` | Default: `100`. |
| `format` | `(value: number) => string` | How the number is written. The default is a percentage. |
| `hideLabel` | `boolean` | Hides the label and the number, but not from screen readers. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Progress label="Uploading 3 files" value={62} />
```

### Unknown length

```tsx
<Progress label="Connecting" value={null} />
```

### Counted

```tsx
<Progress label="Lessons" value={7} max={12} format={(value) => `${value} of 12`} />
```
