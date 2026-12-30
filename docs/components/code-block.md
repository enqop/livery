# CodeBlock

Code to read or to copy, with an optional explanation for each line.

**Use** `notes` to teach: a line with a note can be pressed, and says what it is for. Use
`highlight` to show what changed.

**Avoid** it for a name inside a sentence: write `<code>` there. It doesn't edit code.

```tsx
import { CodeBlock } from "@/components/ui/code-block";
```

| Prop | Type | |
| --- | --- | --- |
| `code` | `string` | **Required.** |
| `title` | `string` | A file name or a language, shown above the code. |
| `highlight` | `number[]` | Line numbers to mark, counted from 1. Default: `[]`. |
| `notes` | `Record<number, React.ReactNode>` | Explanations by line number. Each line becomes a button that opens its note below. |
| `lineNumbers` | `boolean` | Default: `true when the code has more than one line and a title or notes`. |
| `renderLine` | `(line: string, index: number) => React.ReactNode` | Turns one line into elements, for syntax colours. Plain text without it. |

## Examples

### Basic

```tsx
const code = `export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const cached = await env.PAGES.get(pathname);
    if (cached) return new Response(cached);
    return new Response("Not found", { status: 404 });
  },
};`;

<CodeBlock code={code} title="worker.js" />
```

### With notes

Lines that explain themselves when they are pressed.

```tsx
// `code` is the same as above.

<CodeBlock
  code={code}
  title="worker.js"
  notes={{
    2: "Runs once for every request. Nothing stays in memory between two of them.",
    4: "Looks the page up in a store that is copied to every data center, so the answer is close by.",
    6: "Only reached when the store has no page with this address.",
  }}
/>
```

### Highlighted

```tsx
// `code` is the same as above.

<CodeBlock code={code} title="worker.js" highlight={[4, 5]} />
```

### One line

```tsx
<CodeBlock code="npx shadcn@latest add enqop/livery/button" />
```
