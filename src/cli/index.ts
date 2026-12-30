#!/usr/bin/env node
import { existsSync, globSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, styleText } from "node:util";
import { createTheme, type ThemeOptions } from "../theme/create.js";
import { checkTheme, readTokens } from "../theme/evaluate.js";
import { init } from "./init.js";
import { checkFile, rules } from "./rules.js";

const help = `enqop-ui: set up, theme and check a project that uses @enqop/ui

  enqop-ui init [--theme dusk] [--no-agents]
      Adds the CSS import, a section in AGENTS.md and the skills for coding agents.

  enqop-ui docs [component]
      Prints the list of components, or the page of one: enqop-ui docs button

  enqop-ui theme <name> --primary "#0b6e4f" --signal "#ffb238" [options]
      Writes a whole theme that passes contrast in light and in dark.
      --out <file>        default: <name>.css
      --tint <0 to 1>     how much of the primary hue goes into the greys
      --shape             square, crisp, soft, round, pill
      --corner            round, squircle, bevel, notch
      --depth             flat, soft, hard
      --border            hairline, bold
      --density           compact, regular, roomy
      --motion            quick, regular, springy

  enqop-ui check [paths] [--json]
      Finds code that goes around the design system, and themes that can't be read.
      Exits with 1 when it finds something. To keep a line, write a comment above it:
      enqop-allow <rule>: <reason>
`;

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");
const read = (path: string) => readFileSync(path, "utf8");
const defaults = () => readTokens(read(join(packageRoot, "dist/styles/tokens.css")), () => true);

function fail(message: string): never {
  console.error(styleText("red", message));
  process.exit(1);
}

function docs(name?: string) {
  const folder = join(packageRoot, "docs");
  if (!name) return console.log(read(join(folder, "index.md")));
  const wanted = name.toLowerCase().replaceAll(/[^a-z]/g, "");
  const pages = globSync("**/*.md", { cwd: folder });
  const plain = (page: string) => page.replace(/^.*\//, "").replace(".md", "").replaceAll("-", "");
  const page =
    pages.find((page) => plain(page) === wanted) ??
    pages.find((page) => new RegExp(`^## ${wanted}$`, "im").test(read(join(folder, page))));
  if (!page) fail(`There is no page for "${name}". Run \`enqop-ui docs\` for the list.`);
  console.log(read(join(folder, page)));
}

function theme(name: string | undefined, options: Record<string, string | undefined>) {
  if (!name || !options.primary || !options.signal) {
    fail('A theme needs a name and two colours: enqop-ui theme moss --primary "#0b6e4f" --signal "#ffb238"');
  }
  const { out = `${name}.css`, tint, ...rest } = options;
  const css = createTheme({
    ...rest,
    name,
    tint: tint === undefined ? undefined : Number(tint),
  } as ThemeOptions);
  const findings = checkTheme(
    readTokens(css, () => true),
    defaults(),
  );
  if (existsSync(out)) fail(`${out} already exists. Choose another --out.`);
  mkdirSync(dirname(resolve(out)), { recursive: true });
  writeFileSync(out, css);
  console.log(`${styleText("green", "Wrote")} ${out}`);
  for (const { message } of findings) console.log(`  ${message}`);
  console.log(`Import it after @enqop/ui/styles.css and put data-theme="${name}" on <html>.`);
}

function check(paths: string[], json: boolean) {
  const files = paths.flatMap((path) => {
    if (!existsSync(path)) fail(`There is no ${path}.`);
    if (statSync(path).isFile()) return [path];
    return globSync("**/*.{tsx,jsx,css}", {
      cwd: path,
      exclude: (entry) =>
        /^(?:node_modules|dist|build|out|coverage|\..+)$/.test(String(entry).replace(/^.*[\\/]/, "")),
    }).map((file) => join(path, file));
  });
  const tokens = defaults();
  const problems = files.flatMap((file) =>
    checkFile(relative(process.cwd(), resolve(file)), read(file), tokens),
  );
  if (json) {
    console.log(JSON.stringify({ files: files.length, problems }, null, 2));
  } else {
    for (const { file, line, column, rule, found, message } of problems) {
      console.log(
        `${styleText("cyan", `${file}:${line}:${column}`)} ${found} ${styleText("dim", rule)}\n  ${message}`,
      );
    }
    const count = `${files.length} ${files.length === 1 ? "file" : "files"}`;
    if (problems.length === 0) console.log(styleText("green", `Nothing to fix in ${count}.`));
    else {
      const broken = [...new Set(problems.map((problem) => problem.rule))] as (keyof typeof rules)[];
      console.log(`\n${problems.length} to fix in ${count}.`);
      for (const rule of broken) console.log(styleText("dim", `  ${rule}: ${rules[rule]}`));
    }
  }
  process.exitCode = problems.length ? 1 : 0;
}

const { values, positionals } = (() => {
  try {
    const text = { type: "string" } as const;
    return parseArgs({
      allowPositionals: true,
      allowNegative: true,
      options: {
        help: { type: "boolean", short: "h" },
        json: { type: "boolean", default: false },
        agents: { type: "boolean", default: true },
        theme: text,
        out: text,
        primary: text,
        signal: text,
        tint: text,
        shape: text,
        corner: text,
        depth: text,
        border: text,
        density: text,
        motion: text,
      },
    });
  } catch (error) {
    return fail(`${(error as Error).message}\n\n${help}`);
  }
})();

const [command, ...rest] = positionals;
try {
  const { help: wantsHelp, json, agents, theme: themeName, ...look } = values;
  if (wantsHelp || !command) console.log(help);
  else if (command === "docs") docs(rest[0]);
  else if (command === "theme") theme(rest[0], look);
  else if (command === "check") check(rest.length ? rest : ["."], json);
  else if (command === "init") {
    const changes = init(process.cwd(), packageRoot, { theme: themeName, agents });
    for (const { file, what } of changes)
      console.log(`${styleText("green", "Changed")} ${file} ${styleText("dim", what)}`);
    if (changes.length === 0) console.log("Everything is in place already.");
    if (themeName && themeName !== "enqop") console.log(`Now put data-theme="${themeName}" on <html>.`);
    if (agents) console.log("Agents find the component docs in node_modules/@enqop/ui/docs/index.md.");
  } else fail(`There is no command "${command}".\n\n${help}`);
} catch (error) {
  fail((error as Error).message);
}
