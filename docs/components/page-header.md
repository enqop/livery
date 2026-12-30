# PageHeader

The start of a page inside an app: its name, its state and its actions.

**Use** once at the top of every page inside `AppShell`.

```tsx
import { PageHeader } from "@/components/ui/page-header";
```

| Prop | Type | |
| --- | --- | --- |
| `title` | `React.ReactNode` | **Required.** The page's `<h1>`. |
| `description` | `React.ReactNode` | One sentence about what this page is for. Leave it out when the title says it. |
| `breadcrumb` | `BreadcrumbProps["items"]` |  |
| `status` | `React.ReactNode` | A `Badge` or two beside the title. |
| `actions` | `React.ReactNode` | The page's actions, the main one last. |

## Examples

### Basic

```tsx
<PageHeader
  title="checkout"
  description="Takes the payment and writes the order."
  breadcrumb={[{ label: "Services", href: "#services" }, { label: "checkout" }]}
  status={
    <Badge tone="success" dot>
      Healthy
    </Badge>
  }
  actions={
    <>
      <Button variant="outline">Edit</Button>
      <Button>Deploy</Button>
    </>
  }
/>
```
