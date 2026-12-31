# Popover

A small panel tied to the control that opened it.

```tsx
<Popover>
  <PopoverTrigger render={<Button variant="outline">Share</Button>} />
  <PopoverContent title="Share this page">…</PopoverContent>
</Popover>
```

**Use** for a few controls or a short explanation that people open on purpose.

**Avoid** it for a list of actions: use `DropdownMenu`. To explain one word use `Term`.

```tsx
import { Popover, PopoverTrigger, PopoverClose, PopoverContent } from "@/components/ui/popover";
```

| Prop | Type | |
| --- | --- | --- |
| `open` | `boolean` | Whether it is open, when you control it. |
| `defaultOpen` | `boolean` |  |
| `onOpenChange` | `(open: boolean) => void` |  |

## PopoverTrigger

Opens the popover. Pass the button as `render`.

## PopoverClose

Closes the popover. Pass the button as `render`.

## PopoverContent

The panel.

| Prop | Type | |
| --- | --- | --- |
| `title` | `React.ReactNode` | A heading. Without one, give the panel an `aria-label`. |
| `description` | `React.ReactNode` |  |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | Default: `"bottom"`. |
| `align` | `"start" \| "center" \| "end"` | Default: `"center"`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Popover>
  <PopoverTrigger
    render={
      <Button variant="outline">
        <Share2 /> Share
      </Button>
    }
  />
  <PopoverContent title="Share this page" description="Anyone with the link can read it.">
    <div className="flex flex-col gap-3">
      <Field label="Link" hideLabel>
        <Input readOnly defaultValue="https://atlas.example/s/9d1" />
      </Field>
      <PopoverClose render={<Button className="w-full">Copy link</Button>} />
    </div>
  </PopoverContent>
</Popover>
```

### Explanation

```tsx
<span className="inline-flex items-center gap-1">
  Error budget
  <Popover>
    <PopoverTrigger
      render={
        <IconButton
          size="sm"
          tooltip={false}
          label="About the error budget"
          icon={<CircleHelp />}
        />
      }
    />
    <PopoverContent title="Error budget" side="right">
      <p className="type-small text-muted-foreground">
        How long the service may be down this month without breaking its promise of 99.9%. That is
        43 minutes.
      </p>
    </PopoverContent>
  </Popover>
</span>
```
