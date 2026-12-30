# Dialog

A task or a question on top of the page, which waits until it is answered or closed.

```tsx
<Dialog>
  <DialogTrigger render={<Button>New project</Button>} />
  <DialogContent title="New project" description="You can rename it later.">
    <Field label="Name"><Input name="name" /></Field>
    <DialogFooter>
      <DialogClose render={<Button variant="outline">Cancel</Button>} />
      <Button>Create project</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

**Use** for one short task that belongs to the page behind it. Control it with `open` and
`onOpenChange` when saving should close it.

**Avoid** it to ask "are you sure": use `AlertDialog`. For details beside a list use `Sheet`.
A long form deserves a page of its own.

```tsx
import { Dialog, DialogTrigger, DialogClose, DialogContent, DialogFooter } from "@/components/ui/dialog";
```

| Prop | Type | |
| --- | --- | --- |
| `open` | `boolean` | Whether it is open, when you control it. |
| `defaultOpen` | `boolean` |  |
| `onOpenChange` | `(open: boolean) => void` |  |

## DialogTrigger

Opens the dialog. Pass the button as `render`.

## DialogClose

Closes the dialog. Pass the button as `render`.

## DialogContent

The panel. It holds the content and, at the end, a `DialogFooter`.

| Prop | Type | |
| --- | --- | --- |
| `title` | `React.ReactNode` | **Required.** The dialog's heading and its name for screen readers. |
| `description` | `React.ReactNode` |  |
| `size` | `"sm" \| "default" \| "lg"` | Default: `"default"`. |
| `className` | `string` |  |

## DialogFooter

The actions at the end. The main one comes last and sits at the edge.

## Examples

### Basic

Saving closes it. Closing it returns focus to the button that opened it.

```tsx
function NewProject() {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <Plus /> New project
          </Button>
        }
      />
      <DialogContent title="New project" description="You can rename it later.">
        <Form
          onFormSubmit={(values) => {
            create(values);
            setOpen(false);
          }}
        >
          <Field label="Name" name="name" description="Lowercase letters and hyphens.">
            <Input required pattern="[a-z\-]+" placeholder="atlas-web" />
          </Field>
          <Field label="Region" name="region">
            <Select
              defaultValue="fra"
              items={[
                { value: "fra", label: "Frankfurt" },
                { value: "iad", label: "Virginia" },
              ]}
            />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Create project</Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
```
