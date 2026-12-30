# Theme

Shows one part of a page in another theme. Popups opened inside it stay in that theme.

**Use** to show a product in its own identity on a page that belongs to another,
or to turn one section light or dark.

**Avoid** it for the theme of the whole app. Put `data-theme` on `<html>` instead,
so the first paint is already right.

```tsx
import { Theme, ColorModeButton, colorModeScript, useColorMode } from "@/components/ui/theme";
```

| Prop | Type | |
| --- | --- | --- |
| `name` | `string` | The theme's name, as in `[data-theme="…"]`. Its CSS file has to be imported. |
| `mode` | `"light" \| "dark"` | Forces light or dark. Left out, it follows the surrounding page. |

## ColorModeButton

A button that steps through light, dark and the device's setting.

**Use** once per app, in the header or the sidebar footer. Add `colorModeScript` to
`<head>` too, or the page flashes in the wrong mode when it loads.

## colorModeScript

A script for `<head>` that applies the stored light or dark choice before the first paint.

```tsx
<script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
```

## useColorMode

Reads and sets light, dark or system mode for the whole page. Light until set. Remembers the choice.

## Types

```ts
export type ColorMode = "light" | "dark" | "system";
```

## Examples

### Basic

Four themes on one page. The markup inside each is the same.

```tsx
<div className="grid gap-4 sm:grid-cols-2">
  {["enqop", "dusk", "enamel", "relay"].map((name) => (
    <Theme key={name} name={name} className="rounded-surface p-6">
      <Card>
        <CardHeader>
          <CardTitle>Nightly backup</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <Badge tone="signal">Running</Badge>
            <span className="type-small text-muted-foreground">since 02:00</span>
          </div>
          <Field label="Keep for">
            <Select
              defaultValue="30"
              items={[
                { value: "7", label: "7 days" },
                { value: "30", label: "30 days" },
              ]}
            />
          </Field>
          <Button>Save</Button>
        </CardContent>
      </Card>
    </Theme>
  ))}
</div>
```

### Light section

One light section on a dark page.

```tsx
<Theme mode="light" className="surface max-w-96 bg-background p-8">
  <p className="type-heading">Reading in the sun?</p>
  <p className="mt-2 text-muted-foreground">
    Every theme has a light side, and the contrast is checked in both.
  </p>
  <Button variant="signal" className="mt-6">
    Try it
  </Button>
</Theme>
```
