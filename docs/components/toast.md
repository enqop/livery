# Toaster

Where toasts appear. Render it once, near the root of the app.

```tsx
import { Toaster, toast } from "@/components/ui/toast";
```

| Prop | Type | |
| --- | --- | --- |
| `limit` | `number` | How many are visible at once. Default: `3`. |

## toast

Says that something just happened. Call it from anywhere; `<Toaster />` shows it.

```tsx
toast("Link copied");
toast.success("Project archived", { action: { label: "Undo", onClick: restore } });
toast.error("Couldn't save", { description: "You're offline. We'll try again." });
toast.promise(save(), { loading: "Saving", success: "Saved", error: "Couldn't save" });
```

**Use** to confirm an action whose result can't be seen, and to offer "Undo".

**Avoid** it for something people have to read or act on: it disappears. Use `Alert` for
that, and the `error` of `Field` for mistakes in a form.

## Types

```ts
export interface ToastOptions {
  description?: React.ReactNode;
  /** One thing to do about it, such as "Undo". */
  action?: { label: string; onClick: () => void };
  /** Milliseconds. `0` keeps it until it is closed. @default 5000 */
  duration?: number;
}
```

## Examples

### Basic

```tsx
<>
  <div className="flex flex-wrap justify-center gap-3">
    <Button variant="outline" onClick={() => toast("Link copied")}>
      Copy link
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.success("Project archived", {
          action: { label: "Undo", onClick: () => toast("Project restored") },
        })
      }
    >
      Archive
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.error("Couldn't save", { description: "You're offline. We'll try again." })
      }
    >
      Save offline
    </Button>
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1600)), {
          loading: "Uploading 3 files",
          success: "3 files uploaded",
          error: "The upload failed",
        })
      }
    >
      Upload
    </Button>
  </div>
  <Toaster />
</>
```
