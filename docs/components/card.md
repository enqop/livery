# Card

A surface for one subject: its title, its content and what can be done with it.

```tsx
<Card>
  <CardHeader>
    <CardTitle>Error budget</CardTitle>
    <CardDescription>Resets in 12 days</CardDescription>
    <CardAction><Button size="sm" variant="outline">Edit</Button></CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>…</CardFooter>
</Card>
```

**Use** when several subjects share a page and each needs its own edges.

**Avoid** a card inside a card, and a card around the only content on a page. Space and a
heading group things too.

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter } from "@/components/ui/card";
```

## CardHeader

Holds the title, the description and an optional `CardAction` at the end.

## CardTitle

The card's heading.

| Prop | Type | |
| --- | --- | --- |
| `as` | `"h2" \| "h3" \| "h4" \| "div"` | The heading level that fits the page. Default: `"h3"`. |

## CardDescription

One line under the title.

## CardAction

A control at the end of the header.

## CardContent

The body of the card.

## CardFooter

Actions or a summary, separated from the body by a line.

## Examples

### Basic

```tsx
<Card className="w-[min(24rem,88vw)]">
  <CardHeader>
    <CardTitle as="h2">Storage</CardTitle>
    <CardDescription>Images, backups and logs</CardDescription>
    <CardAction>
      <IconButton size="sm" label="Storage options" icon={<Ellipsis />} />
    </CardAction>
  </CardHeader>
  <CardContent>
    <Meter label="Used" value={68} max={100} limit={90} format={(value) => `${value} of 100 GB`} />
  </CardContent>
  <CardFooter>
    <span className="type-small text-muted-foreground">Full in about 40 days</span>
    <Button size="sm" variant="outline" className="ms-auto">
      Add space
    </Button>
  </CardFooter>
</Card>
```

### Plain

Content on its own needs no header.

```tsx
<Card className="w-[min(24rem,88vw)]">
  <CardContent>
    <Badge>Changelog</Badge>
    <p className="type-subheading mt-3">Search looks inside code now</p>
    <p className="type-small mt-1 text-muted-foreground">
      Results from the lesson you are reading come first.
    </p>
  </CardContent>
</Card>
```
