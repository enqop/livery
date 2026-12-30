# Patterns

How the components fit together. Each pattern is a start, not a rule.

## Which frame

| You are making | Start with |
| --- | --- |
| A tool people work in all day | `AppShell`, and a `PageHeader` on every page |
| A website, documentation, a course | `SiteHeader`, then sections with the `page` class |
| One task, such as sign in or a lesson | No navigation. One narrow column, and a way out |
| An app for a phone, or a canvas | `Dock` at the bottom, three to six places |

## A page in a tool

```tsx
<AppShell brand="Atlas" currentPath={pathname} nav={nav}>
  <PageHeader title="Deploys" actions={<Button><Plus /> New deploy</Button>} />
  <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_21rem]">
    <div className="flex flex-col gap-5">{/* what people came for */}</div>
    <div className="flex flex-col gap-5">{/* facts and history */}</div>
  </div>
</AppShell>
```

Start every grid with `grid-cols-1`. Without it a wide table can push the page sideways on a phone.

## A section on a website

```tsx
<section className="page grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[22rem_minmax(0,1fr)] lg:py-24">
  <h2 className="type-title">Writing</h2>
  <div>…</div>
</section>
```

Set the first line of a site in `type-display` and give it room. Let one thing on the page be large.

## A form

- `Form` around everything, `Field` around each control, and the same `name` on the field and in the errors from your server.
- One column. Two fields share a row only when they are read as one, such as a date and a time.
- Put the button at the start of the last line and name what it does.
- Keep it enabled. Pressing it shows what is missing.

## A setting that saves itself

`Switch position="end"` in a card, one per line. Save on change. If saving fails, switch it back and say so with `toast.error`.

## A list that can be long

`Table` in a `Card`, `Pagination` below it. Details of a row open in a `Sheet`, so the list keeps its place.

## The four states of everything

| State | Show |
| --- | --- |
| Loading | `Skeleton` in the shape of what comes, for more than half a second |
| Empty | `Empty` with the first step |
| Failed | `Alert tone="destructive"` where the content would be, with a way to try again |
| There | The content |

## Doing something that can be undone

Do it at once. Then `toast.success("Project archived", { action: { label: "Undo", onClick: restore } })`.

## Doing something that can't

`AlertDialog`. Name the thing in the title and what goes with it in the description.

## An action whose result has no place

`ActionButton` for copy, send and save: the button itself says how it went. When the page shows the result anyway, use `Button`.

## One thing to play with

A page someone opens for pleasure, or to feel a value change, can have one large control: a `Dial`, a `Scrubber`, a `Carousel`, a `SortableList`. Give it the most room and keep the rest quiet. In a tool, use `Slider` and `NumberField`.

## An agent at work

`Orb` with one short line that says what it is doing now: "Reading the logs". Change its `state` when the kind of work changes. When the work is done, put the answer in the same place. Don't keep a history of every step on the page.

## Words on a picture

`Glass` over the picture, with the words on the dark side. Never set words on a picture without it, because the next picture will be a light one.

## A sidebar people can put away

`AppShell foldable`. Give every link an icon, and remember the choice with `onFoldedChange`.

## A page that arrives

`enter-list` on the first group of a page, `reveal` on what people scroll to. [Motion](motion.md) says when, and when not.

## Numbers

`Stat` for the two to four numbers someone opens the page for. `Dial` when there is only one. `RollingNumber` for a number that changes while people look at it. `LineChart` for how one changed. `BlockChart` for where the peaks are in two directions, such as day and hour. `Meter` for how full something is. `Journey` for one thing on its way. `Table` for everything else.
