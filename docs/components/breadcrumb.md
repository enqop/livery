# Breadcrumb

Where this page sits, with a way back to each level above it.

**Use** from the third level down. `PageHeader` has a place for it.

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `{ label: string; href?: string }[]` | **Required.** From the top down. The last one is the current page and needs no `href`. |

## Examples

### Basic

```tsx
<Breadcrumb
  items={[
    { label: "Projects", href: "#projects" },
    { label: "Atlas", href: "#atlas" },
    { label: "Deploy 8f2c1a" },
  ]}
/>
```
