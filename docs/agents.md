# For coding agents

Livery is written to be used by Claude Code, Codex and others without a long prompt. After `enqop-livery init`, "make a settings page" is enough.

## What an agent finds

| Where | What |
| --- | --- |
| `AGENTS.md` | Four rules and where to look. `init` writes it |
| `node_modules/@enqop/livery/docs/index.md` | Every component with one line on when to use it |
| `node_modules/@enqop/livery/docs/components/*.md` | Rules, props and working examples for each one |
| `.agents/skills` and `.claude/skills` | `livery-interface` to build a page, `livery-theme` to make a theme |
| `npx enqop-livery theme` | A whole theme from one colour, or from the code or link that the theme studio copied |
| `npx enqop-livery docs button` | The same page in the terminal |
| `npx enqop-livery check` | What went around the design system, with what to write instead |

The docs are inside the package, so they always describe the version that is installed. They are generated from the source: the comment above a component is what the editor shows, what the documentation shows and what an agent reads.

## The check

Most of what makes an interface look generated is measurable: colours that aren't in the theme, a bare `<button>`, a font size nobody chose. `enqop-livery check` finds it and says what to write instead. Give an agent the command and it corrects itself.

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

Run it in CI next to your linter. `--json` gives the result as data. When a line has a good reason to be different, write the reason above it:

```tsx
{/* livery-allow font-size: the price is the whole page */}
```

## In the documentation site

Storybook serves the same knowledge over MCP at `/mcp` while it runs, and `/llms.txt` lists every page as Markdown.

## A good first prompt

> Build the billing page for this app with Livery: the current plan, usage against its limits, past invoices, and changing the card.

Say what people need to do on the page. Leave the look to the system.
