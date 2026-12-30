# AlertDialog

Asks before something that can't be undone. It has to be answered; pressing outside does nothing.

```tsx
<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive">Delete project</Button>} />
  <AlertDialogContent
    title="Delete “atlas”?"
    description="Its 14 deploys and all logs are deleted too. This can't be undone."
    action="Delete project"
    onAction={remove}
  />
</AlertDialog>
```

**Use** the name of the thing in the `title`, what will be lost in the `description`, and the
verb again in `action`.

**Avoid** it for anything that can be undone. Do it, then offer "Undo" in a `toast`.

```tsx
import { AlertDialog, AlertDialogTrigger, AlertDialogContent } from "@/components/ui/alert-dialog";
```

| Prop | Type | |
| --- | --- | --- |
| `open` | `boolean` | Whether it is open, when you control it. |
| `defaultOpen` | `boolean` |  |
| `onOpenChange` | `(open: boolean) => void` |  |

## AlertDialogTrigger

Opens the question. Pass the button as `render`.

## AlertDialogContent

The question and its two answers.

| Prop | Type | |
| --- | --- | --- |
| `title` | `React.ReactNode` | **Required.** The question, with the name of the thing: "Delete “atlas”?" |
| `description` | `React.ReactNode` | **Required.** What happens if they go on. |
| `action` | `string` | **Required.** The verb and its object: "Delete project". |
| `onAction` | `() => void` |  |
| `cancel` | `string` | Default: `"Cancel"`. |
| `tone` | `"destructive" \| "default"` | `default` is for steps that are final but remove nothing, such as sending. Default: `"destructive"`. |
| `children` | `React.ReactNode` | More content, such as a field to type the name in. |
| `className` | `string` |  |

## Examples

### Basic

Focus starts on the safe answer.

```tsx
<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive">Delete project</Button>} />
  <AlertDialogContent
    title="Delete “atlas”?"
    description="Its 14 deploys and all of its logs are deleted too. This can't be undone."
    action="Delete project"
    onAction={remove}
  />
</AlertDialog>
```

### Send

For a step that is final but removes nothing.

```tsx
<AlertDialog>
  <AlertDialogTrigger render={<Button>Send to 1,204 people</Button>} />
  <AlertDialogContent
    tone="default"
    title="Send “What's new in March”?"
    description="1,204 subscribers get it in the next ten minutes. A sent email can't be taken back."
    action="Send now"
    cancel="Keep editing"
  />
</AlertDialog>
```
