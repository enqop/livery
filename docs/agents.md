# For coding agents

Livery is written to be used by Claude Code, Codex and others without a long prompt. Give your project the skills and the tools, and "make a settings page" is enough:

```sh
npx shadcn@latest add enqop/livery/skills enqop/livery/tools
```

## What an agent finds

| Where | What |
| --- | --- |
| `.agents/skills` and `.claude/skills` | `livery-interface` to build a page, `livery-theme` to make a theme |
| `components/ui/*.tsx` | The components. The comment on each one says when to use it, and when not to |
| [`docs/index.md`](https://raw.githubusercontent.com/enqop/livery/main/docs/index.md) | Every component with one line on when to use it |
| [`docs/components/*.md`](https://github.com/enqop/livery/tree/main/docs/components) | Rules, props and working examples for each one |
| `bun scripts/livery/cli theme` | A whole theme from one colour, or from the code or link that the theme studio copied |
| `bun scripts/livery/cli check src` | What went around the design system, with what to write instead |

The docs are generated from the source: the comment above a component is what the editor shows, what the documentation shows and what an agent reads.

## The check

Most of what makes an interface look generated is measurable: colours that aren't in the theme, a bare `<button>`, a font size nobody chose. `bun scripts/livery/cli check src` finds it and says what to write instead. Give an agent the command and it corrects itself.

| Rule | Finds |
| --- | --- |
| `palette` | Tailwind palette colours, such as `bg-blue-500` |
| `raw-color` | Hex, `rgb()` or `oklch()` outside a theme file |
| `dark-color` | `dark:` in front of a colour |
| `native-control` | `<button>`, `<input>`, `<select>`, `<textarea>`, `<dialog>` |
| `clickable` | `onClick` on a `<div>` or a `<span>` |
| `focus-style` | `outline-none` without another focus style |
| `font-size` | `text-[13px]` |
| `depth` | `shadow-md`, `rounded-2xl` and other fixed shadows and corners |
| `theme` | A theme with missing tokens, unreadable text or chart colours that look alike |

It runs with [Bun](https://bun.sh) and leaves the copied components alone. Run it in CI next to your linter. `--json` gives the result as data. When a line has a good reason to be different, write the reason above it:

```tsx
{/* livery-allow font-size: the price is the whole page */}
```

## In the documentation site

Storybook serves the same knowledge over MCP at `/mcp` while it runs, and `/llms.txt` lists every page as Markdown.

## A good first prompt

> Build the billing page for this app with Livery: the current plan, usage against its limits, past invoices, and changing the card.

Say what people need to do on the page. Leave the look to the system.
