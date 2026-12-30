# Orb

A small ball of dots that shows what an agent is doing, with the words beside it. It takes the
colour of the text around it.

**Use** while an agent works and the kind of work changes: it reads, then searches, then writes.

**Avoid** it for a wait that is always the same: use `Spinner`. Show one at a time.

```tsx
import { Orb } from "@/components/ui/orb";
```

| Prop | Type | |
| --- | --- | --- |
| `state` | `"thinking" \| "reading" \| "searching" \| "writing" \| "listening"` | What the agent is doing. The dots flow from one shape to the next. Default: `"thinking"`. |
| `label` | `string` | Says it in words: "Reading the brief". Default: `the state`. |
| `hideLabel` | `boolean` | Shows only the dots. The label is still read out. |
| `size` | `number` | The width of the ball in pixels. Default: `28`. |
| `className` | `string` |  |

## Types

```ts
export type OrbState = "thinking" | "reading" | "searching" | "writing" | "listening";
```

## Examples

### Basic

```tsx
<Orb state="reading" label="Reading the brief" />
```

### States

The dots flow from one kind of work to the next.

```tsx
const states: OrbState[] = ["thinking", "reading", "searching", "writing", "listening"];

function States() {
  const [state, setState] = React.useState<OrbState>("thinking");
  return (
    <div className="flex flex-col items-center gap-8">
      <Orb state={state} size={200} className="type-heading flex-col gap-4" />
      <ToggleGroup
        label="State"
        value={state}
        onValueChange={(next) => setState(next as OrbState)}
        items={states.map((one) => ({
          value: one,
          label: one.charAt(0).toUpperCase() + one.slice(1),
        }))}
      />
    </div>
  );
}
```

### Small

In a line of text, at the size of an icon.

```tsx
<p className="surface flex items-center gap-3 px-4 py-2.5">
  <Orb state="searching" size={24} label="Searching your library" />
</p>
```
