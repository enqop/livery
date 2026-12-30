# Empty

What a list or a page shows when it has nothing in it.

**Use** to say what belongs here and to offer the first step. For a search without results,
say what was searched for and offer to clear it.

```tsx
import { Empty } from "@/components/ui/empty";
```

| Prop | Type | |
| --- | --- | --- |
| `title` | `React.ReactNode` | **Required.** What will be here: "No deploys yet". |
| `description` | `React.ReactNode` | How to get the first one, or why nothing matched. |
| `icon` | `React.ReactNode` |  |
| `action` | `React.ReactNode` | The button or link that fills this space. |

## Examples

### Basic

```tsx
<Empty
  icon={<Inbox />}
  title="No messages yet"
  description="Share your address and the first one will show up here."
  action={<Button>Copy my address</Button>}
/>
```

### No results

```tsx
<Empty
  icon={<SearchX />}
  title="Nothing for “kubernets”"
  description="Check the spelling, or try a shorter word."
  action={<Button variant="outline">Clear search</Button>}
/>
```
