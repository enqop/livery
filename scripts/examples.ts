import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "@babel/parser";
import type * as t from "@babel/types";

export interface Example {
  name: string;
  note: string;
  code: string;
}

const isNode = (value: unknown): value is t.Node =>
  typeof value === "object" && value !== null && typeof (value as t.Node).type === "string";

/** Everything inside a node, except names that are only keys: `a` in `{ a: 1 }` and in `b.a`. */
function* walk(node: t.Node): Generator<t.Node> {
  yield node;
  for (const [name, value] of Object.entries(node)) {
    if ((name === "key" || name === "property") && !("computed" in node && node.computed)) continue;
    for (const child of Array.isArray(value) ? value : [value]) if (isNode(child)) yield* walk(child);
  }
}

/** Takes `satisfies X` and `as X` away. */
const bare = (node: t.Node): t.Node =>
  node.type === "TSSatisfiesExpression" || node.type === "TSAsExpression" ? bare(node.expression) : node;

/**
 * Turns the stories of one component into code that can be copied: the story's args become
 * props, data it uses comes along, and everything that only matters to Storybook is left out.
 */
export function readExamples(source: string): Example[] {
  const program = parse(source, { sourceType: "module", plugins: ["typescript", "jsx"] }).program;
  const text = (node: t.Node) => source.slice(node.start ?? 0, node.end ?? 0);
  const property = (node: t.Node | undefined, name: string) => {
    if (node?.type !== "ObjectExpression") return undefined;
    const found = node.properties.find(
      (item) => item.type === "ObjectProperty" && item.key.type === "Identifier" && item.key.name === name,
    );
    return found?.type === "ObjectProperty" ? bare(found.value) : undefined;
  };
  const isMock = (node: t.Node) => node.type === "CallExpression" && text(node.callee) === "fn";

  const data = new Map<string, t.Node>();
  let meta: t.Node | undefined;
  const stories: { name: string; note: string; story: t.Node }[] = [];
  for (const statement of program.body) {
    const declaration = statement.type === "ExportNamedDeclaration" ? statement.declaration : statement;
    if (declaration?.type !== "VariableDeclaration") continue;
    const [first] = declaration.declarations;
    if (first?.id.type !== "Identifier" || !first.init) continue;
    const { name } = first.id;
    if (name === "meta") meta = bare(first.init);
    else if (statement !== declaration) {
      const comment = statement.leadingComments?.at(-1)?.value ?? "";
      const note = comment
        .replace(/^\*/, "")
        .replace(/\n\s*\*/g, "")
        .trim();
      stories.push({ name, note, story: bare(first.init) });
    } else if (!isMock(first.init)) data.set(name, declaration);
  }

  const component = property(meta, "component");
  const args = (node: t.Node | undefined) => {
    const object = property(node, "args");
    const list = object?.type === "ObjectExpression" ? object.properties : [];
    return list.flatMap((item): [string, t.Node][] => {
      if (item.type !== "ObjectProperty") return [];
      const key =
        item.key.type === "Identifier"
          ? item.key.name
          : item.key.type === "StringLiteral"
            ? item.key.value
            : "";
      return isMock(item.value) || key === "className" ? [] : [[key, bare(item.value)]];
    });
  };
  const attribute = ([name, value]: [string, t.Node]) => {
    if (value.type === "StringLiteral" && !value.value.includes('"')) return `${name}="${value.value}"`;
    if (value.type === "BooleanLiteral" && value.value) return name;
    return `${name}={${text(value)}}`;
  };

  const shown = new Set<string>();
  return stories.flatMap(({ name, note, story }) => {
    if (/"!(?:dev|autodocs)"/.test(property(story, "tags") ? text(property(story, "tags") as t.Node) : ""))
      return [];
    const given = new Map([...args(meta), ...args(story)]);
    for (const [key, value] of given)
      if (value.type === "Identifier" && value.name === "undefined") given.delete(key);
    const render = property(story, "render") ?? property(meta, "render");
    const props = (taken: string[]) =>
      [...given]
        .filter(([key]) => key !== "children" && !taken.includes(key))
        .map(attribute)
        .join(" ");

    let code: string;
    if (render?.type === "ArrowFunctionExpression" || render?.type === "FunctionExpression") {
      const spread = [...walk(render.body)].find(
        (node) => node.type === "JSXOpeningElement" && /\{\.\.\.args\}/.test(text(node)),
      ) as t.JSXOpeningElement | undefined;
      const taken = (spread?.attributes ?? []).flatMap((item) =>
        item.type === "JSXAttribute" && item.name.type === "JSXIdentifier" ? [item.name.name] : [],
      );
      const opening = spread ? text(spread) : "";
      const child = given.get("children");
      const whole =
        child?.type === "StringLiteral" && opening.endsWith("/>")
          ? `${opening.slice(0, -2)}>${child.value}</${text(spread?.name as t.Node)}>`
          : opening;
      code = text(render.body)
        .replace(opening, () => whole)
        .replace(/^\s*args\.\w+\?\.\(.*\);\n/gm, "")
        .replace("{...args}", () => props(taken))
        .replace(/\bargs\.(\w+)/g, (match, key) =>
          given.has(key) ? `(${text(given.get(key) as t.Node)})` : match,
        );
      if (render.body.type === "BlockStatement") {
        const own = render.type === "FunctionExpression" ? render.id?.name : undefined;
        code = `function ${own ?? name}() ${code}`;
      }
    } else {
      const children = given.get("children");
      const tag = component ? text(component) : "";
      const inside =
        children?.type === "StringLiteral"
          ? children.value
          : children?.type.startsWith("JSX")
            ? text(children)
            : children
              ? `{${text(children)}}`
              : "";
      code = inside ? `<${tag} ${props([])}>${inside}</${tag}>` : `<${tag} ${props([])} />`;
    }

    const used = new Set<string>();
    const bring = (snippet: string) => {
      const names = [
        ...walk(parse(snippet, { sourceType: "module", plugins: ["typescript", "jsx"] }).program),
      ];
      for (const node of names) {
        if (node.type !== "Identifier" || used.has(node.name) || !data.has(node.name)) continue;
        used.add(node.name);
        bring(text(data.get(node.name) as t.Node));
      }
    };
    bring(code);
    const lead = [...data]
      .filter(([key]) => used.has(key))
      .map(([key, node]) => (shown.has(key) ? `// \`${key}\` is the same as above.` : text(node)))
      .join("\n\n");
    for (const key of used) shown.add(key);
    return [
      {
        name: name.replace(/([a-z])([A-Z])/g, (_, a, b) => `${a} ${b.toLowerCase()}`),
        note,
        code: `${lead}${lead ? "\n\n" : ""}${code}`,
      },
    ];
  });
}

/** Formats all examples in one go. */
export function format(examples: Example[]) {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const folder = mkdtempSync(join(tmpdir(), "enqop-livery-examples-"));
  try {
    writeFileSync(
      join(folder, "biome.json"),
      JSON.stringify({ root: true, formatter: { indentStyle: "space", indentWidth: 2, lineWidth: 100 } }),
    );
    for (const [index, { code }] of examples.entries()) writeFileSync(join(folder, `${index}.tsx`), code);
    const run = spawnSync(join(root, "node_modules/.bin/biome"), ["format", "--write", "."], {
      cwd: folder,
      encoding: "utf8",
    });
    if (run.status !== 0) throw new Error(`An example can't be formatted.\n${run.stderr}`);
    for (const [index, example] of examples.entries()) {
      const code = readFileSync(join(folder, `${index}.tsx`), "utf8").trim();
      example.code = code.startsWith("function") ? code : code.replace(/;$/, "");
    }
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}
