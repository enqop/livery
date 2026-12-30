# Timeline

What happened, in order, with the time of each event.

**Use** for incidents, audit logs and activity. Newest first or oldest first, but the same
everywhere in the app.

```tsx
import { Timeline } from "@/components/ui/timeline";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `TimelineItem[]` | **Required.** |

## Types

```ts
export interface TimelineItem {
  /** When it happened, as it should be read: "02:48" or "3 Mar". */
  time: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** `signal` is for the latest entry of something still going on. @default "neutral" */
  tone?: Tone;
}
```

## Examples

### Basic

```tsx
<Timeline
  items={[
    {
      time: "03:12",
      tone: "signal",
      title: "Rolling back to 7e90b1",
      description: "4 of 12 machines done",
    },
    { time: "03:09", title: "Inés took the incident" },
    {
      time: "03:04",
      tone: "destructive",
      title: "Checkout stopped taking payments",
      description: "Error rate at 31%",
    },
    { time: "02:58", tone: "neutral", title: "Deploy 8f2c1a finished" },
  ]}
/>
```
