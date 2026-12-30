---

name: livery-interface
description: Builds and changes user interfaces with Livery (copied from enqop/livery with shadcn). Use for any page, screen, form, dialog, dashboard, landing page or component in a project that has Livery in components/ui, and when asked to make an interface look better or fit the design system.
---

# Build an interface with Livery

The goal is a page that a careful designer would sign: clear about its one purpose, made of the system's own parts, and finished in every state.

## Before you write markup

1. Read [index.md](https://raw.githubusercontent.com/enqop/livery/main/docs/index.md). It lists every component with one line on when to use it.
2. Read [patterns.md](https://raw.githubusercontent.com/enqop/livery/main/docs/patterns.md) for the frame, the form and the list you are about to make.
3. Read the page of each component you will use, at `https://raw.githubusercontent.com/enqop/livery/main/docs/components/<name>.md`, or the comments in `components/ui/<name>.tsx`. The file in the project wins, because people can change it. If a component is missing, copy it: `npx shadcn@latest add enqop/livery/<name>`. Don't guess them from other libraries: the names look like shadcn/ui, but many parts take data, such as `items`, instead of children.
4. Answer in one sentence: what does someone come to this page to do? That thing gets the most room, the first place and the one `default` button.

## While you build

- Components first, tokens second, your own CSS last. If you need the same bare markup twice, look again: there is probably a component.
- Hierarchy comes from the type styles, space and position. Use `type-display` once at most, on a page that introduces something. Tools start with `PageHeader`.
- Space separates groups. A card is for a subject with its own edges. No card inside a card, and no page made only of equal cards in a grid.
- Things people touch have a body; everything else is quiet. One large control on a page is a pleasure, three are a toy shop.
- Motion comes from the components, `enter-list` and `reveal`. Read `motion.md` before you add an animation library.
- The signal colour says "now". Components apply it. Add it yourself only to something that is current, selected or live.
- Real content. Write names, numbers and sentences that could be true, in lengths that vary. Never "Lorem ipsum", "John Doe" or "Item 1".
- Words: a button is a verb and its object. An error says what to do next. No filler above a heading, no exclamation marks.
- Let the theme decide the look. Don't add gradients, glows, emoji, coloured side stripes or icons in tinted circles.

## Every state

Loading, empty, failed, one item, very many items, a very long name. Decide each one; `patterns.md` says which component it needs.

## Before you say it is done

1. Run `bun scripts/livery/cli check src` on the files you changed and fix what it finds. Use `livery-allow` only with a reason you would defend.
2. Look at it, if you can run a browser: at 390 pixels wide and at 1280, in light and in dark. Nothing scrolls sideways, nothing is cut off.
3. Use it with only the keyboard: every control can be reached, the focus is visible, Escape closes what opened.
4. Take away one thing that isn't needed.
