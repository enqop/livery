# Term

A word in running text that explains itself when it is pressed.

**Use** the first time a word appears that some readers won't know. It works with touch, a
mouse and a keyboard.

**Avoid** it for text everyone needs in order to go on, and more than once per paragraph.

```tsx
import { Term } from "@/components/ui/term";
```

| Prop | Type | |
| --- | --- | --- |
| `children` | `React.ReactNode` | **Required.** The word as it stands in the sentence. |
| `definition` | `React.ReactNode` | **Required.** What it means, in one or two plain sentences. |
| `name` | `string` | The word on its own, when the sentence bends it: "container" for "containers". |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<p className="type-body w-[min(30rem,86vw)]">
  Most teams stopped installing programs on servers by hand. They ship{" "}
  <Term
    name="container"
    definition="A program packed together with everything it needs, so it runs the same way on every machine."
  >
    containers
  </Term>{" "}
  instead, and let the platform decide where each one runs.
</p>
```
