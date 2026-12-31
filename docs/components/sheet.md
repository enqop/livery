# Sheet

A panel from the edge of the screen, for details or controls that go with the page.

```tsx
<Sheet>
  <SheetTrigger render={<Button variant="outline">Filters</Button>} />
  <SheetContent title="Filters">…</SheetContent>
</Sheet>
```

**Use** `right` for the details of a row, `left` for navigation on a phone, `bottom` for a
short list of choices on a phone. It can be swiped away.

**Avoid** it for a question that needs an answer: use `Dialog`.

```tsx
import { Sheet, SheetTrigger, SheetClose, SheetContent } from "@/components/ui/sheet";
```

| Prop | Type | |
| --- | --- | --- |
| `side` | `"left" \| "right" \| "bottom"` | The edge it comes from. Default: `"right"`. |
| `open` | `boolean` | Whether it is open, when you control it. |
| `defaultOpen` | `boolean` |  |
| `onOpenChange` | `(open: boolean) => void` |  |

## SheetTrigger

Opens the sheet. Pass the button as `render`.

## SheetClose

Closes the sheet. Pass the button as `render`.

## SheetContent

The panel. It scrolls by itself.

| Prop | Type | |
| --- | --- | --- |
| `title` | `React.ReactNode` | **Required.** The sheet's heading and its name for screen readers. |
| `description` | `React.ReactNode` |  |
| `footer` | `React.ReactNode` | Stays at the bottom while the content scrolls. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Sheet side="right">
  <SheetTrigger
    render={
      <Button variant="outline">
        <SlidersHorizontal /> Filters
      </Button>
    }
  />
  <SheetContent
    title="Filters"
    footer={
      <>
        <Button variant="ghost">Reset</Button>
        <SheetClose render={<Button>Show 18 lessons</Button>} />
      </>
    }
  >
    <div className="flex flex-col gap-8">
      <CheckboxGroup
        label="Level"
        defaultValue={["first"]}
        items={[
          { value: "first", label: "First steps" },
          { value: "practice", label: "Practice" },
          { value: "deep", label: "Deep dives" },
        ]}
      />
      <Slider
        label="Up to"
        defaultValue={15}
        min={5}
        max={60}
        step={5}
        format={(value) => `${value} minutes`}
      />
    </div>
  </SheetContent>
</Sheet>
```

### Details

The details of one record, beside the list it came from.

```tsx
<Sheet>
  <SheetTrigger render={<Button variant="outline">Open deploy 8f2c1a</Button>} />
  <SheetContent title="8f2c1a" description="Fix the empty state of search">
    <DescriptionList
      items={[
        { term: "Status", description: <Badge tone="success">Live</Badge> },
        { term: "Branch", description: "main" },
        { term: "Built in", description: "41 s" },
        { term: "By", description: "Inés Duarte" },
      ]}
    />
  </SheetContent>
</Sheet>
```
