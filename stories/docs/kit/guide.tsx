import { Markdown, Unstyled } from "@storybook/addon-docs/blocks";
import * as React from "react";
import { CodeBlock, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui";
import { renderLine } from "./code";
import { pageFor } from "./pages";

const textOf = (node: React.ReactNode): string =>
  React.Children.toArray(node)
    .map((child) =>
      React.isValidElement<{ children?: React.ReactNode }>(child)
        ? textOf(child.props.children)
        : String(child),
    )
    .join("");
const slug = (node: React.ReactNode) =>
  textOf(node)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function Anchor({ href = "", children }: React.ComponentProps<"a">) {
  const inside = /^[\w/.-]+\.md$/.test(href);
  return (
    <a className="link" href={inside ? pageFor(href) : href} target={inside ? "_top" : undefined}>
      {children}
    </a>
  );
}

function Pre({ children }: React.ComponentProps<"pre">) {
  return <CodeBlock code={textOf(children)} renderLine={renderLine} className="my-6 max-w-3xl" />;
}

/** Named after its first cells, so that two tables on a page have two names. */
function MarkdownTable({ children }: React.ComponentProps<"table">) {
  const [head, body] = React.Children.toArray(children).map((part) => {
    const first = React.isValidElement<{ children?: React.ReactNode }>(part)
      ? React.Children.toArray(part.props.children)[0]
      : undefined;
    return React.isValidElement<{ children?: React.ReactNode }>(first)
      ? textOf(React.Children.toArray(first.props.children)[0])
      : "";
  });
  return (
    <Table label={`${head || "Component"}: ${body}`} containerClassName="my-6 max-w-4xl">
      {children}
    </Table>
  );
}

const overrides = {
  h1: ({ children }: React.ComponentProps<"h1">) => <h1 className="type-title mb-8">{children}</h1>,
  h2: ({ children }: React.ComponentProps<"h2">) => (
    <h2 id={slug(children)} className="type-heading mt-14 mb-3 scroll-mt-8">
      {children}
    </h2>
  ),
  h3: ({ children }: React.ComponentProps<"h3">) => (
    <h3 id={slug(children)} className="type-subheading mt-10 mb-2">
      {children}
    </h3>
  ),
  p: ({ children }: React.ComponentProps<"p">) => <p className="type-body measure my-4">{children}</p>,
  ul: ({ children }: React.ComponentProps<"ul">) => (
    <ul className="type-body measure my-4 list-disc space-y-2 ps-5 marker:text-muted-foreground">
      {children}
    </ul>
  ),
  ol: ({ children }: React.ComponentProps<"ol">) => (
    <ol className="type-body measure my-4 list-decimal space-y-2 ps-5 marker:text-muted-foreground">
      {children}
    </ol>
  ),
  blockquote: ({ children }: React.ComponentProps<"blockquote">) => (
    <blockquote className="type-lead my-8 max-w-2xl rounded-surface bg-muted px-6 py-2 text-foreground">
      {children}
    </blockquote>
  ),
  a: Anchor,
  code: ({ children }: React.ComponentProps<"code">) => (
    <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono">{children}</code>
  ),
  pre: Pre,
  table: MarkdownTable,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: ({ children }: React.ComponentProps<"th">) => <TableHead>{children}</TableHead>,
  td: ({ children }: React.ComponentProps<"td">) => (
    <TableCell className="wrap-anywhere min-w-32 whitespace-normal align-top">{children}</TableCell>
  ),
};

/** Markdown from `docs`, set in Livery. The same files ship in the package, where agents read them. */
export function Prose({ children }: { children: string }) {
  return (
    <Unstyled>
      <Markdown options={{ overrides, forceBlock: true }}>{children}</Markdown>
    </Unstyled>
  );
}
