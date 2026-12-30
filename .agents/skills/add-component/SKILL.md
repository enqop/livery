---

name: add-component
description: Adds a component to Enqop UI or changes an existing one, with its story, tests and docs. Use in this repository when asked for a new component, a new variant or prop, or a fix to how a component looks or behaves.
---

# Add or change a component

The goal is a component that people use right the first time, in every theme, without reading more than its comment.

## First, is it needed?

- Two real screens need it, or it carries behaviour that is hard to get right, such as focus or keyboard control.
- No component here does it with the props it has. A new variant is cheaper than a new component; a composition in `docs/patterns.md` is cheaper than both.

Say so when the answer is no.

## Write it

1. One file in `src/components`, exported from `src/index.ts`. Start from the closest neighbour. Behaviour comes from Base UI; read its docs for the part before you write your own.
2. `"use client"` only when the file needs state, effects or context.
3. Required props for what people forget: a `label`, a `title`. Data in, such as `items`, when the parts always come in the same shape.
4. Only tokens. If two themes need a different value, it is a new token: add it to `src/styles/tokens.css` and to `src/theme/contract.ts`, with one line on what it is for.
5. What is current, selected or live uses `hold`. Nothing else uses the signal colour. What can be moved by hand uses `grip` or `knob`.
6. The comment is the documentation: one sentence on what it is, then **Use** and **Avoid**. Each prop that isn't obvious gets a line. This text appears in the editor, in Storybook and in the Markdown for agents, so write it once and write it well.

## Show it

7. A story in `stories/components`, with a `Playground` story and one story for each thing it can do. Use content that could be true. Give the interactive ones a `play` test, written as a person would use it.

## Check it

8. Run these and fix what they find:

   ```sh
   bun run fix && bun run build && bun run check && bun test
   bun run test:stories stories/components/your-component.stories.tsx
   ```

   The stories run in six themes, light and dark, with an accessibility check in each.
9. Look at it in all six themes with `bun run dev`. Relay is dense and sharp, Dusk is round and roomy: most mistakes show up in one of the two.
10. Commit it as `feat: …` or `fix: …`. The version and the release notes are made from that, so don't write them by hand.
