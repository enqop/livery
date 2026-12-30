# Tabs

Different content in the same place, one panel at a time.

```tsx
<Tabs defaultValue="logs">
  <TabsList label="Deploy">
    <TabsTrigger value="logs">Logs</TabsTrigger>
    <TabsTrigger value="config">Config</TabsTrigger>
  </TabsList>
  <TabsContent value="logs">…</TabsContent>
  <TabsContent value="config">…</TabsContent>
</Tabs>
```

**Use** for two to six sides of the same thing, when people need one at a time.

**Avoid** it when people compare the panels, for steps in an order (use `Steps`), and for
the pages of a site (use links).

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
```

| Prop | Type | |
| --- | --- | --- |
| `value` | `string` | The `value` of the open tab, when you control it. |
| `defaultValue` | `string` | The `value` of the tab that is open at first. |
| `onValueChange` | `(value: string) => void` |  |
| `orientation` | `"horizontal" \| "vertical"` | Default: `"horizontal"`. |
| `className` | `string` |  |

## TabsList

The row of tabs. The current one is held, and the hold slides when it changes.

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** Names the set of tabs for screen readers. |
| `className` | `string` |  |

## TabsTrigger

One tab.

| Prop | Type | |
| --- | --- | --- |
| `className` | `string` |  |

## TabsContent

The panel for the tab with the same `value`.

| Prop | Type | |
| --- | --- | --- |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Tabs defaultValue="logs" orientation="horizontal" className="w-[min(36rem,88vw)]">
  <TabsList label="Deploy 8f2c1a">
    <TabsTrigger value="logs">
      <ScrollText /> Logs
    </TabsTrigger>
    <TabsTrigger value="config">
      <SlidersHorizontal /> Settings
    </TabsTrigger>
    <TabsTrigger value="source">
      <FileCode2 /> Source
    </TabsTrigger>
  </TabsList>
  <TabsContent value="logs">
    <CodeBlock
      code={"Installed 214 packages in 3.1 s\nBuilt 38 pages in 9.4 s\nLive at atlas.example"}
    />
  </TabsContent>
  <TabsContent value="config">
    <DescriptionList
      items={[
        { term: "Machine", description: "Small" },
        { term: "Region", description: "Frankfurt" },
      ]}
    />
  </TabsContent>
  <TabsContent value="source">
    <p className="text-muted-foreground">Built from commit 8f2c1a on main.</p>
  </TabsContent>
</Tabs>
```

### Vertical

```tsx
<Tabs defaultValue="config" orientation="vertical" />
```
