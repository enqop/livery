# DescriptionList

The facts about one thing: names on one side, values on the other.

**Use** for details of a single record. For many records with the same facts use `Table`.

```tsx
import { DescriptionList } from "@/components/ui/description-list";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `{ term: React.ReactNode; description: React.ReactNode }[]` | **Required.** |
| `layout` | `"rows" \| "stacked"` | `rows` puts term and value on one line, `stacked` puts the value under its term. Default: `"rows"`. |

## Examples

### Basic

```tsx
<DescriptionList
  items={[
    { term: "Plan", description: "Pro" },
    { term: "Renews", description: "4 April 2027" },
    { term: "Seats", description: "6 of 10" },
    { term: "Status", description: <Badge tone="success">Active</Badge> },
  ]}
/>
```

### Stacked

```tsx
<DescriptionList
  items={[
    { term: "Plan", description: "Pro" },
    { term: "Renews", description: "4 April 2027" },
    { term: "Seats", description: "6 of 10" },
    { term: "Status", description: <Badge tone="success">Active</Badge> },
  ]}
  layout="stacked"
/>
```
