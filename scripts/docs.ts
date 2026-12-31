/**
 * Writes the Markdown that ships inside the package: a page for each component, the list of
 * components, the tokens and llms.txt. The source is the comments in `src` and the stories.
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { builtinResolvers, type Documentation, type PropDescriptor, parse } from "react-docgen";
import { contract, pairs } from "../src/theme/contract.js";
import { type Example, format, readExamples } from "./examples.js";

const root = new URL("../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const write = (path: string, text: string) => writeFileSync(new URL(path, root), `${text.trimEnd()}\n`);
const kebab = (name: string) => name.replace(/([a-z\d])([A-Z])/g, "$1-$2").toLowerCase();
const cell = (text: string) => text.replace(/\s+/g, " ").replaceAll("|", "\\|").trim();

interface Page {
  file: string;
  /** The file in `src/ui` it lives in. */
  source: string;
  title: string;
  group: string;
  parts: Documentation[];
  extras: { name: string; description: string }[];
  types: string[];
  examples: Example[];
}

function table(props: Record<string, PropDescriptor>) {
  const rows = Object.entries(props).map(([name, prop]) => {
    const [text = "", fallback] = (prop.description ?? "").split(/\s*@default\s*/);
    const type =
      prop.tsType && "raw" in prop.tsType && prop.tsType.raw ? prop.tsType.raw : (prop.tsType?.name ?? "");
    const value = fallback ?? prop.defaultValue?.value;
    const facts = [
      prop.required ? "**Required.**" : "",
      cell(text),
      value ? `Default: \`${cell(String(value))}\`.` : "",
    ];
    return `| \`${name}\` | \`${cell(type).replace(/^\\\| /, "")}\` | ${facts.filter(Boolean).join(" ")} |`;
  });
  return rows.length ? `| Prop | Type | |\n| --- | --- | --- |\n${rows.join("\n")}` : "";
}

/** Exported types that props refer to by name, such as `NavGroup`. */
function types(source: string) {
  const found = source.matchAll(/^export (?:interface (\w+)[^{]*\{[\s\S]*?\n\}|type (\w+) =[\s\S]*?;)$/gm);
  return [...found].filter(([, a, b]) => !/Props$/.test(a ?? b ?? "")).map(([text]) => text);
}

/** Exported functions and constants that aren't components, with their comments. */
function extras(source: string, known: Set<string>) {
  const found = source.matchAll(/\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*export (?:function|const) (\w+)/g);
  return [...found]
    .filter(([, , name = ""]) => !known.has(name))
    .map(([, comment = "", name = ""]) => ({
      name,
      description: comment.replace(/^\s*\* ?/gm, "").trim(),
    }));
}

/** The names a file gives away, or undefined when `src/ui/index.ts` exports all of it. */
const index = read("src/ui/index.ts");
function exported(file: string) {
  const list = new RegExp(`export \\{([^}]*)\\} from "./${file}"`).exec(index)?.[1];
  return list?.match(/\w+/g);
}

const stories = new Map(
  readdirSync(new URL("stories/components", root)).map((file) => [
    file.replace(".stories.tsx", ""),
    read(`stories/components/${file}`),
  ]),
);

const pages: Page[] = [];
for (const file of readdirSync(new URL("src/ui", root))
  .filter((file) => file.endsWith(".tsx"))
  .sort()) {
  const name = file.replace(".tsx", "");
  const source = read(`src/ui/${file}`);
  let parts: Documentation[] = [];
  try {
    parts = parse(source, {
      filename: new URL(`src/ui/${file}`, root).pathname,
      resolver: new builtinResolvers.FindExportedDefinitionsResolver(),
    }).filter((part) => part.description);
  } catch (error) {
    if (!String(error).includes("No suitable component definition")) throw error;
  }
  // A file can hold more than one component with a story of its own, such as Meter and Progress.
  const own = parts
    .map((part) => kebab(part.displayName ?? ""))
    .filter((part) => part !== name && stories.has(part));
  const split = [name, ...own];
  for (const page of split) {
    const mine = parts.filter((part) => {
      const key = kebab(part.displayName ?? "");
      return page === name ? !own.includes(key) : key === page;
    });
    const known = new Set(parts.map((part) => part.displayName ?? ""));
    const open = exported(name);
    const others =
      page === name ? extras(source, known).filter((extra) => !open || open.includes(extra.name)) : [];
    if (mine.length + others.length === 0) continue;
    const story = stories.get(page) ?? "";
    const title = mine[0]?.displayName ?? others[0]?.name ?? page;
    const group = /title: "(\w+)\//.exec(story)?.[1] ?? "Setup";
    pages.push({
      file: page,
      source: name,
      title,
      group,
      parts: mine,
      extras: others,
      types: page === name ? types(source) : [],
      examples: story ? readExamples(story) : [],
    });
  }
}

format(pages.flatMap((page) => page.examples));

rmSync(new URL("docs/components", root), { recursive: true, force: true });
mkdirSync(new URL("docs/components", root), { recursive: true });

const summary = (page: Page) => {
  const text = (page.parts[0]?.description ?? page.extras[0]?.description ?? "").split(/\n\s*\n/)[0] ?? "";
  return cell(text.replace(/```[\s\S]*?```/g, ""));
};

for (const page of pages) {
  const names = [
    ...page.parts.map((part) => part.displayName ?? ""),
    ...page.extras.map((extra) => extra.name),
  ];
  const sections = page.parts.map((part, index) =>
    [
      `${index === 0 ? "#" : "##"} ${part.displayName}`,
      part.description,
      index === 0
        ? `\`\`\`tsx\nimport { ${names.join(", ")} } from "@/components/ui/${page.source}";\n\`\`\``
        : "",
      table(part.props ?? {}),
    ]
      .filter(Boolean)
      .join("\n\n"),
  );
  sections.push(
    ...page.extras.map((extra, index) =>
      [
        `${page.parts.length === 0 && index === 0 ? "#" : "##"} ${extra.name}`,
        extra.description,
        page.parts.length === 0 && index === 0
          ? `\`\`\`tsx\nimport { ${names.join(", ")} } from "@/components/ui/${page.source}";\n\`\`\``
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    ),
  );
  if (page.types.length) sections.push(`## Types\n\n\`\`\`ts\n${page.types.join("\n\n")}\n\`\`\``);
  if (page.examples.length) {
    sections.push(
      `## Examples\n\n${page.examples
        .map(({ name, note, code }) =>
          [`### ${name === "Playground" ? "Basic" : name}`, note, `\`\`\`tsx\n${code}\n\`\`\``]
            .filter(Boolean)
            .join("\n\n"),
        )
        .join("\n\n")}`,
    );
  }
  write(`docs/components/${page.file}.md`, sections.join("\n\n"));
}

const order = ["Actions", "Forms", "Overlays", "Navigation", "Display", "Feedback", "Brand", "Setup"];
const catalogue = order
  .map((group) => {
    const rows = pages
      .filter((page) => page.group === group)
      .map((page) => `| [${page.title}](components/${page.file}.md) | ${summary(page)} |`);
    return rows.length ? `### ${group}\n\n| Component | |\n| --- | --- |\n${rows.join("\n")}` : "";
  })
  .filter(Boolean)
  .join("\n\n");

write(
  "docs/index.md",
  `# Livery

React components on Base UI and Tailwind CSS 4, with themes that change everything. People copy them into their project with shadcn, and own the code.

## Read first

- [Principles](principles.md): the ideas behind every decision. Two minutes.
- [Patterns](patterns.md): how components fit together into pages, forms and lists.
- [Theming](theming.md): make a theme, change one, use tokens in your own markup.
- [Motion](motion.md): how things arrive and change, without a library.
- [Tokens](tokens.md): every variable a theme can set.
- [Install](install.md) and [coding agents](agents.md).

## Rules

1. Look for a component below before you write markup. Read its page: it says when to use it, and when not to.
2. For everything else use tokens: \`bg-card\`, \`text-muted-foreground\`, \`border-input\`, \`rounded-surface\`, \`type-heading\`. Never hex colours, Tailwind palette colours or \`dark:\` colours.
3. The signal colour marks what is current, selected or live. One \`default\` button per view.
4. Every control has a name. \`label\` and \`title\` props are required for that reason.
5. Icons come from \`lucide-react\`, without a size: components set it.
6. Run \`bun scripts/livery/cli check src\` at the end and fix what it finds.

## Components

${catalogue}`,
);

write(
  "docs/tokens.md",
  `# Tokens

Set these in a \`[data-theme="…"]\` block. The ones marked with * are needed; the rest has a default. Colours are written \`light-dark(light, dark)\`.

${Object.entries(contract)
  .map(
    ([group, tokens]) =>
      `## ${group[0]?.toUpperCase()}${group.slice(1)}\n\n| Token | What it is for |\n| --- | --- |\n${tokens.map((token) => `| \`--${token.name}\`${token.required ? " *" : ""} | ${cell(token.use)} |`).join("\n")}`,
  )
  .join("\n\n")}

## Worked out for you

\`success\`, \`warning\`, \`info\` and \`destructive\` each get a \`-soft\` background and a \`-text\` colour that is readable on it. \`signal\` gets \`signal-soft\`.

## What has to be readable

The \`check\` command measures these, in light and in dark.

| Text or mark | On | At least |
| --- | --- | --- |
${pairs.map((pair) => `| \`${pair.text}\` | \`${pair.on}\` | ${pair.least}:1 |`).join("\n")}`,
);

const site = "https://livery.enqop.com";
write(
  ".storybook/public/llms.txt",
  `# Livery

> React components on Base UI and Tailwind CSS 4, with themes that change everything. Copy one into a project with \`npx shadcn@latest add enqop/livery/button\`.

## Guides

${["install", "principles", "patterns", "theming", "motion", "tokens", "agents"].map((name) => `- [${read(`docs/${name}.md`).split("\n")[0]?.slice(2)}](${site}/md/${name}.md)`).join("\n")}

## Components

${pages.map((page) => `- [${page.title}](${site}/md/components/${page.file}.md): ${summary(page)}`).join("\n")}`,
);

console.log(`Wrote ${pages.length} component pages.`);
