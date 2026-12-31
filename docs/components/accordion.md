# Accordion

Sections that open under their titles.

**Use** for questions and details that most people skip. Write titles that tell people
whether to open them.

**Avoid** it to shorten a page people need to read in full.

```tsx
import { Accordion } from "@/components/ui/accordion";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `{ value?: string; title: React.ReactNode; content: React.ReactNode }[]` | **Required.** `[{ title, content }]`. `value` identifies an item and defaults to its position. |
| `defaultValue` | `string[]` | The `value`s that start open. |
| `multiple` | `boolean` | Lets several be open at once. Default: `true`. |
| `as` | `"h2" \| "h3" \| "h4"` | The heading level of the titles. Default: `"h3"`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Accordion
  defaultValue={["cancel"]}
  items={[
    {
      value: "cancel",
      title: "Can I cancel at any time?",
      content:
        "Yes. You keep access until the end of the month you paid for, and we don't ask why.",
    },
    {
      value: "team",
      title: "Can I share it with my team?",
      content:
        "A plan is for one person. For three people or more, a team plan costs less for each of you.",
    },
    {
      value: "offline",
      title: "Do lessons work offline?",
      content: "Reading does. Exercises run on our machines, so they need a connection.",
    },
  ]}
/>
```

### One at aTime

Opening one closes the other.

```tsx
<Accordion
  defaultValue={["cancel"]}
  items={[
    {
      value: "cancel",
      title: "Can I cancel at any time?",
      content:
        "Yes. You keep access until the end of the month you paid for, and we don't ask why.",
    },
    {
      value: "team",
      title: "Can I share it with my team?",
      content:
        "A plan is for one person. For three people or more, a team plan costs less for each of you.",
    },
    {
      value: "offline",
      title: "Do lessons work offline?",
      content: "Reading does. Exercises run on our machines, so they need a connection.",
    },
  ]}
  multiple={false}
/>
```
