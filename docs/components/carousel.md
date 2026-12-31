# Carousel

Cards with one in the middle. Drag them, press one at the side, or use the arrow keys.

**Use** for a small set of pictures people enjoy going through: work, places, covers.

**Avoid** it to hide things people need. They see one at a time and many never move it: use a
grid of `Card` for those. It never moves by itself.

```tsx
import { Carousel } from "@/components/ui/carousel";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What the cards are: "Selected work". Read by screen readers. |
| `items` | `readonly CarouselItem[]` | **Required.** Five to twelve work best. |
| `layout` | `"spotlight" \| "arc" \| "ring"` | `spotlight` is a flat row, `arc` lays the cards on a hill, `ring` stands them in a circle. Default: `"spotlight"`. |
| `value` | `string` | The `id` of the card in the middle, when you control it. |
| `defaultValue` | `string` |  |
| `onValueChange` | `(id: string) => void` |  |
| `className` | `string` |  |

## Types

```ts
export interface CarouselItem {
  id: string;
  /** Shown under the cards while this one is in the middle. */
  title: string;
  description?: React.ReactNode;
  /** A picture or a drawing. It fills the card and is decoration: say what matters in the title. */
  media: React.ReactNode;
  /** One button or link, shown with the title. */
  action?: React.ReactNode;
}
```

## Examples

### Basic

```tsx
const covers = [
  { id: "dunes", title: "Shaped by wind", description: "Nine days, one ridge, no footprints." },
  { id: "tide", title: "Low water", description: "What the harbour keeps when the sea goes out." },
  { id: "orchard", title: "Orchard rows", description: "Counted from above, picked by hand." },
  { id: "dusk", title: "Slow evenings", description: "The sun takes an hour here. So did we." },
  { id: "snow", title: "First snow", description: "Everything loud is under it." },
  { id: "signal", title: "Warning light", description: "A lamp that has worked since 1911." },
  { id: "night", title: "Open late", description: "Three streets that never close." },
] as const;

<Carousel
  label="Photo stories"
  defaultValue="orchard"
  items={covers.map((cover) => ({
    ...cover,
    media: <Cover name={cover.id} />,
    action: (
      <Button variant="secondary" size="sm">
        Open the story
      </Button>
    ),
  }))}
/>
```

### Arc

The cards lie on a hill, and the words are in the valley.

```tsx
// `covers` is the same as above.

<Carousel
  label="Photo stories"
  defaultValue="orchard"
  items={covers.map((cover) => ({
    ...cover,
    media: <Cover name={cover.id} />,
    action: (
      <Button variant="secondary" size="sm">
        Open the story
      </Button>
    ),
  }))}
  layout="arc"
/>
```

### Ring

The cards stand in a circle and turn.

```tsx
// `covers` is the same as above.

<Carousel
  label="Photo stories"
  defaultValue="orchard"
  items={covers.map((cover) => ({
    ...cover,
    media: <Cover name={cover.id} />,
    action: (
      <Button variant="secondary" size="sm">
        Open the story
      </Button>
    ),
  }))}
  layout="ring"
/>
```
