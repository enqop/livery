# Button

Does something on this page.

**Use** a verb and its object as the text: "Save changes", not "OK". Put an icon before the
text when it helps people find the action again. One `default` button per view.

**Avoid** it for going somewhere: use `ButtonLink`. For a button with only an icon use
`IconButton`. Don't disable a submit button to signal missing fields; let people press it
and show what is missing.

```tsx
import { Button, ButtonLink } from "@/components/ui/button";
```

| Prop | Type | |
| --- | --- | --- |
| `variant` | `"default" \| "secondary" \| "outline" \| "ghost" \| "link" \| "signal" \| "destructive"` | How much attention it asks for. `default` is the main action, one per view. `outline` and `secondary` are for the others. `ghost` is for toolbars and dense rows. `signal` starts something live, such as a run. `link` is for an action inside a sentence or a table row. `destructive` removes something for good. Default: `"default"`. |
| `size` | `"sm" \| "default" \| "lg" \| "icon" \| "icon-sm"` | `icon` and `icon-sm` are square; prefer `IconButton`, which also asks for a label. Default: `"default"`. |
| `type` | `"button" \| "submit" \| "reset"` | Set `submit` for the button that sends a form. Default: `"button"`. |
| `disabled` | `boolean` |  |
| `onClick` | `React.MouseEventHandler<HTMLElement>` |  |
| `loading` | `boolean` | Shows a spinner, keeps the width and blocks presses. The button stays focusable. Default: `false`. |
| `className` | `string` |  |

## ButtonLink

A link that looks like a `Button`. It is a real `<a>`, so it can be opened in a new tab.

**Use** for the one or two destinations a page wants people to take.

**Avoid** it inside running text: write `<a className="link">` there.

| Prop | Type | |
| --- | --- | --- |
| `href` | `string` | **Required.** |
| `variant` | `"default" \| "secondary" \| "outline" \| "ghost" \| "link" \| "signal" \| "destructive"` | Same as `Button`. Default: `"default"`. |
| `size` | `"sm" \| "default" \| "lg" \| "icon" \| "icon-sm"` | Same as `Button`. Default: `"default"`. |

## Examples

### Basic

```tsx
<Button>Save changes</Button>
```

### Variants

One `default` button per view. The others step back so it can lead.

```tsx
<div className="flex flex-wrap items-center gap-3">
  <Button>Publish</Button>
  <Button variant="secondary">Preview</Button>
  <Button variant="outline">Save draft</Button>
  <Button variant="ghost">Discard</Button>
  <Button variant="link">See the history</Button>
  <Button variant="signal">
    <Play /> Run now
  </Button>
  <Button variant="destructive">
    <Trash2 /> Delete post
  </Button>
</div>
```

### Sizes

```tsx
<div className="flex flex-wrap items-center gap-3">
  <Button size="sm">Add row</Button>
  <Button>Add project</Button>
  <Button size="lg">Create account</Button>
</div>
```

### With icon

An icon goes before the text when it names the action, and after it when it points somewhere.

```tsx
<div className="flex flex-wrap items-center gap-3">
  <Button>
    <Plus /> New project
  </Button>
  <Button variant="outline">
    <Download /> Export CSV
  </Button>
  <Button variant="ghost">
    Read the guide <ArrowRight />
  </Button>
</div>
```

### Loading

The width stays the same, so nothing around it moves. A second press does nothing.

```tsx
function Deploy() {
  const [loading, setLoading] = React.useState(false);
  return (
    <Button
      loading={loading}
      onClick={(event) => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1500);
      }}
    >
      Deploy
    </Button>
  );
}
```

### Disabled

Say nearby why a button can't be pressed yet.

```tsx
<div className="flex items-center gap-4">
  <Button disabled>Merge</Button>
  <p className="type-small text-muted-foreground">Two checks are still running.</p>
</div>
```

### As link

Looks like a button, but it is a link: it can be opened in a new tab and copied.

```tsx
<div className="flex flex-wrap items-center gap-3">
  <ButtonLink href="#start" size="lg">
    Start the first lesson <ArrowRight />
  </ButtonLink>
  <ButtonLink href="#plans" size="lg" variant="outline">
    Compare plans
  </ButtonLink>
</div>
```
