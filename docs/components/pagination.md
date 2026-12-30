# Pagination

Moves through a long list one page at a time, and says how long it is.

**Use** under a `Table`. Keep the page in the address, so it can be shared.

```tsx
import { Pagination } from "@/components/ui/pagination";
```

| Prop | Type | |
| --- | --- | --- |
| `page` | `number` | **Required.** Counted from 1. |
| `pageSize` | `number` | **Required.** |
| `total` | `number` | **Required.** How many records there are in all. |
| `onPageChange` | `(page: number) => void` | **Required.** |
| `noun` | `string` | What is being counted, in the plural: "deploys". Default: `""`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
function Pages() {
  const [page, setPage] = React.useState(1);
  return (
    <Pagination pageSize={25} total={1204} noun="deploys" page={page} onPageChange={setPage} />
  );
}
```
