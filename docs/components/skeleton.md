# Skeleton

A quiet placeholder in the shape of content that is still loading.

**Use** the same sizes the content will have, so nothing jumps when it arrives. Put
`aria-busy="true"` on the region that is loading.

**Avoid** it for waits under half a second; show nothing instead.

```tsx
import { Skeleton } from "@/components/ui/skeleton";
```

## Examples

### Basic

```tsx
<Card className="w-80" aria-busy="true" aria-label="Loading the profile" role="region">
  <CardContent className="flex items-center gap-4">
    <Skeleton className="size-12 shrink-0 rounded-full" />
    <div className="flex flex-1 flex-col gap-2.5">
      <Skeleton className="w-3/5" />
      <Skeleton className="h-3 w-4/5" />
    </div>
  </CardContent>
</Card>
```
