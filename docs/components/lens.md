# Lens

A drop of glass that can be moved over a picture. It bends what is behind it, in browsers that
can, and is clear glass in the others.

**Use** once, over a picture that is there to be looked at. Its parent has to be `relative`.

**Avoid** it over text people have to read. It is an ornament and does nothing.

```tsx
import { Lens } from "@/components/ui/lens";
```

| Prop | Type | |
| --- | --- | --- |
| `at` | `{ x: number; y: number }` | Where it lies at first, as two parts of the space around it from 0 to 1. Default: `{ x: 0.6, y: 0.6 }`. |
| `size` | `number` | Its width and height in pixels. Default: `132`. |
| `className` | `string` |  |

## Examples

### Basic

Drag it. The picture is only there to be looked at.

```tsx
<div className="surface relative h-72 w-[min(30rem,88vw)] overflow-clip">
  <Coast className="absolute inset-0 size-full" />
  <Lens size={132} />
</div>
```
