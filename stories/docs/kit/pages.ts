const files = import.meta.glob<string>("../../../docs/components/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export interface ComponentPage {
  file: string;
  name: string;
  /** What it is, in one sentence. */
  summary: string;
  use?: string;
  avoid?: string;
  /** Everything else that is said before the first table. */
  more: string;
  names: string[];
  /** Every prop in its tables. Base UI has more, and they work, but they aren't part of the promise. */
  props: string[];
  examples: Map<string, string>;
  source: string;
}

/** Reads a generated page, so that people and agents see the same words and the same code. */
function read(file: string, source: string): ComponentPage {
  const [, name = "", rest = ""] = /^# (.+)\n\n([\s\S]*)$/.exec(source) ?? [];
  const [about = ""] = rest.split(/```tsx\nimport /);
  const names = /import \{ (.+) \} from "@enqop\/livery"/.exec(source)?.[1]?.split(", ") ?? [];
  const blocks = about.trim().split(/\n\n(?=\*\*|```|[A-Z])/);
  const starting = (word: string) => blocks.find((block) => block.startsWith(`**${word}**`));
  const use = starting("Use");
  const avoid = starting("Avoid");
  const examples = new Map(
    [...source.matchAll(/^### (.+)\n\n[\s\S]*?```tsx\n([\s\S]*?)\n```/gm)].map(
      ([, title = "", code = ""]) => [title, code],
    ),
  );
  return {
    file,
    name,
    summary: blocks[0] ?? "",
    use,
    avoid,
    more: blocks
      .slice(1)
      .filter((block) => block !== use && block !== avoid)
      .join("\n\n"),
    names,
    props: [...source.matchAll(/^\| `([\w-]+)` \|/gm)].map(([, prop = ""]) => prop),
    examples,
    source,
  };
}

export const pages = new Map(
  Object.entries(files).map(([path, source]) => {
    const file = path.replace(/^.*\/|\.md$/g, "");
    return [file, read(file, source)];
  }),
);

const groups: Record<string, string> = {};
const index = import.meta.glob<string>("../../../docs/index.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
let group = "";
export const catalogue = new Map<string, ComponentPage[]>();
for (const line of Object.values(index)[0]?.split("\n") ?? []) {
  const heading = /^### (.+)/.exec(line)?.[1];
  if (heading) group = heading;
  const file = /^\| \[.+?\]\(components\/(.+?)\.md\)/.exec(line)?.[1];
  const page = file && pages.get(file);
  if (!file || !page) continue;
  groups[file] = group;
  catalogue.set(group, [...(catalogue.get(group) ?? []), page]);
}

const guides: Record<string, string> = {
  "install.md": "start-install",
  "principles.md": "start-principles",
  "patterns.md": "start-patterns",
  "theming.md": "start-theming",
  "motion.md": "start-motion",
  "agents.md": "start-for-agents",
  "tokens.md": "foundations-tokens",
  "index.md": "start-welcome",
};

/** Where a Markdown file lives in this site. */
export function pageFor(href: string) {
  const file = href.replace(/^.*\/|\.md$/g, "");
  const id = guides[href] ?? `${groups[file]}-${file.replaceAll("-", "")}`.toLowerCase();
  return `./?path=/docs/${id}--docs`;
}
