# Textarea

Several lines of text. It grows as people write.

**Use** inside `Field`, for answers longer than a sentence.

```tsx
import { Textarea } from "@/components/ui/textarea";
```

| Prop | Type | |
| --- | --- | --- |
| `rows` | `number` | Lines shown while it is empty. It grows with the text. Default: `3`. |

## Examples

### Basic

```tsx
<Field
  label="What changed?"
  description="Two or three sentences for people who missed it."
  className="w-100 max-w-full"
>
  <Textarea rows={3} />
</Field>
```

### Filled

It grows with the text, up to a limit.

```tsx
<Field
  label="What changed?"
  description="Two or three sentences for people who missed it."
  className="w-100 max-w-full"
>
  <Textarea
    rows={3}
    defaultValue="Search now looks inside code blocks too.

Results from the lesson you are reading come first. Everything else is sorted by how recently it changed."
  />
</Field>
```
