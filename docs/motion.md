# Motion

Do you need a library for this? No. Everything here is CSS that the browser runs by itself, so it stays smooth while your JavaScript is busy. The one exception is `Orb`, which draws its dots on a canvas. It adds about four kilobytes to your styles and nothing to your bundle.

The theme decides how it feels. One number in the recipe, `motion`, sets how long things take, how far they travel and whether they swing a little at the end. Relay is short and dry. Enqop has some spring in it. You write the same classes in both.

## Things that arrive

| Class | What it does |
| --- | --- |
| `enter` | The element comes up into its place when it is added to the page |
| `enter-list` | Its children do that one after another |
| `reveal` | The element arrives while people scroll to it |
| `shimmer` | A light goes over words, while something is being worked on |

```tsx
<ul className="enter-list flex flex-col gap-3">
  {results.map((result) => (
    <li key={result.id}>{result.title}</li>
  ))}
</ul>
```

Use `enter-list` for the first screen of a page and for results that were asked for. Use `reveal` on pages people read from top to bottom, never in a tool: someone who scrolls through a table is looking for something.

## Things that change

These components move by themselves:

| Component | What moves |
| --- | --- |
| `Tabs`, `ToggleGroup`, `Dock`, `AppShell` | The hold slides from the old thing to the new one |
| `RollingNumber`, and with it `Stat` and `Dial` | Only the digits that are different |
| `ActionButton` | The button closes to a ring and opens again with the result |
| `SortableList` | A row is picked up, and the others make room |
| `LikeButton` | A small burst, once |
| `Switch`, `Tabs` | The side in front leaves first, so the key stretches like a drop |
| `Folder` | The papers fan out |
| `Carousel` | The cards follow the finger, and then settle |
| `Journey` | The traveller follows the curve |
| `BlockChart` | Blocks rise and sink with their numbers, in a wave from the back |
| `Receipt` | It is printed line by line, and falls when it is torn off |
| `Orb` | The dots flow from one kind of work to the next |
| `Dialog`, `Sheet`, `DropdownMenu` and other popups | They come from the place that opened them |

## One view becomes the next

`withTransition` changes the page and lets the browser draw what lies between. Give the same `viewTransitionName` to an element before and after, and it travels from one place to the other.

```tsx
import { withTransition } from "@/components/lib/transition";

<Card style={{ viewTransitionName: open ? undefined : "cover" }}>
  <Button onClick={() => withTransition(() => setOpen(true))}>Open the album</Button>
</Card>
```

A browser that can't do it changes the page at once. So does one whose owner asked for less motion.

## Your own

Use the tokens, and your motion belongs to the theme too.

```tsx
<div className="transition-[translate] duration-(--duration-slow) ease-(--ease-settle)" />
```

| Token | Use it for |
| --- | --- |
| `--duration-fast` | Hover and press |
| `--duration-base` | Menus and small changes |
| `--duration-slow` | Panels, and things that travel far |
| `--ease-move` | Most things |
| `--ease-settle` | Things that slide into a place. In a lively theme they go a little too far and come back |
| `--enter-shift`, `--enter-scale`, `--enter-gap` | How things arrive |

## Less of it

When someone has switched on "reduce motion", nothing takes time, nothing travels and `reveal` does nothing. You don't have to write anything for that, as long as you use the tokens.

## When a library is worth it

Add one when an animation has to follow physics and a finger at the same time, such as a card that is thrown, or when many steps have to run as one film. [Motion](https://motion.dev) is good at both. For everything on this page it would be weight without a gain.
