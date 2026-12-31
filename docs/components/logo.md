# EnqopMark

The Enqop mark: what is left of "qop" when only the stems of q and p stay, holding the o.

**Use** for the favicon, avatars and small places. It takes the colour of the text around it;
the o is always the signal colour.

```tsx
import { EnqopMark, EnqopWordmark } from "@/components/ui/logo";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string \| null` | Read by screen readers. Pass `null` when the name stands beside it. Default: `"Enqop"`. |

## EnqopWordmark

The Enqop name, drawn. The o is filled with the signal colour.

**Use** in the header of Enqop's own site and in the footer of its products.

| Prop | Type | |
| --- | --- | --- |
| `label` | `string \| null` | Read by screen readers. Pass `null` when the name stands beside it. Default: `"Enqop"`. |

## Examples

### Basic

```tsx
<EnqopWordmark />
```

### Mark

```tsx
<div className="flex items-end gap-8">
  <EnqopMark className="size-28" />
  <EnqopMark className="size-12" />
  <EnqopMark className="size-6" />
  <EnqopMark className="size-4" />
</div>
```
