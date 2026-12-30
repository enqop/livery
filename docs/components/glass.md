# Glass

A pane of glass over a picture. One side of it is dark, so that words on it can always be read.
Everything inside uses the dark colours of the theme.

**Use** over one large picture: a cover, a map, a player.

**Avoid** it over plain colour, where there is nothing to see through, and for whole pages of
text: use `Card`.

```tsx
import { Glass } from "@/components/ui/glass";
```

| Prop | Type | |
| --- | --- | --- |
| `kind` | `"clear" \| "frosted" \| "reeded"` | `clear` only catches light, `frosted` blurs, `reeded` has upright ribs. Default: `"frosted"`. |
| `ink` | `"start" \| "bottom" \| "all" \| "none"` | The side where the glass turns dark. Words go there, because they can be read on any picture. Default: `"all"`. |

## Examples

### Basic

```tsx
<div className="relative flex min-h-96 w-[min(100vw-2rem,46rem)] items-center overflow-clip rounded-surface p-8">
  <Coast className="absolute inset-0 size-full" />
  <Glass
    kind="frosted"
    ink="start"
    className="flex min-h-72 w-full max-w-lg flex-col justify-between p-7"
  >
    <div className="max-w-[16ch]">
      <p className="type-title">Pier Nine at dusk</p>
      <p className="mt-2 text-muted-foreground">Low water at 19:42</p>
    </div>
    <Button className="self-start">Plan a visit</Button>
  </Glass>
</div>
```

### Reeded

Upright ribs, as in the door of an old office. What is behind them becomes colour.

```tsx
<div className="relative flex min-h-96 w-[min(100vw-2rem,46rem)] items-center overflow-clip rounded-surface p-8">
  <Coast className="absolute inset-0 size-full" />
  <Glass
    kind="reeded"
    ink="start"
    className="flex min-h-72 w-full max-w-lg flex-col justify-between p-7"
  >
    <div className="max-w-[16ch]">
      <p className="type-title">Pier Nine at dusk</p>
      <p className="mt-2 text-muted-foreground">Low water at 19:42</p>
    </div>
    <Button className="self-start">Plan a visit</Button>
  </Glass>
</div>
```

### Clear

Only light. Good for a frame around the part of a picture that matters.

```tsx
<div className="relative flex min-h-96 w-[min(100vw-2rem,46rem)] items-center overflow-clip rounded-surface p-8">
  <Coast className="absolute inset-0 size-full" />
  <Glass
    kind="clear"
    ink="bottom"
    className="flex min-h-72 w-full max-w-lg flex-col justify-between p-7"
  >
    <div className="max-w-[16ch]">
      <p className="type-title">Pier Nine at dusk</p>
      <p className="mt-2 text-muted-foreground">Low water at 19:42</p>
    </div>
    <Button className="self-start">Plan a visit</Button>
  </Glass>
</div>
```
