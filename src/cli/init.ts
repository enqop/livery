import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const START = "<!-- enqop-livery -->";
const END = "<!-- /enqop-livery -->";

const guide = `${START}
## Interface

This project uses Livery (\`@enqop/livery\`) for everything people see.

- Before you write or change an interface, read \`node_modules/@enqop/livery/docs/index.md\`. It lists every component and says when to use it. Each one has its own page beside it.
- Build from components first, then from tokens (\`bg-card\`, \`text-muted-foreground\`, \`type-heading\`, \`rounded-surface\`). Don't write hex colours, Tailwind palette colours or \`dark:\` colours.
- The signal colour marks what is current, selected or live. Don't use it for decoration.
- When you are done, run \`npx enqop-livery check\` and fix what it finds.
${END}`;

export interface Change {
  file: string;
  what: string;
}

function* walk(folder: string): Generator<string> {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    if (/^(?:node_modules|dist|build|out|coverage|\..*)$/.test(entry.name)) continue;
    const path = join(folder, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

/** Sets a project up. Running it again changes only what is missing or out of date. */
export function init(
  root: string,
  packageRoot: string,
  options: { theme?: string; agents: boolean },
): Change[] {
  const changes: Change[] = [];
  const write = (path: string, content: string, what: string) => {
    if (existsSync(path) && readFileSync(path, "utf8") === content) return;
    writeFileSync(path, content);
    changes.push({ file: relative(root, path), what });
  };

  const themes = readdirSync(join(packageRoot, "dist/styles/themes")).map((file) => file.replace(".css", ""));
  const theme = options.theme;
  if (theme && !themes.includes(theme)) {
    throw new Error(
      `There is no theme "${theme}". Choose ${themes.join(", ")}, or make one with \`enqop-livery theme\`.`,
    );
  }

  const css = [...walk(root)].find(
    (path) => path.endsWith(".css") && /@import\s+["']tailwindcss["']/.test(readFileSync(path, "utf8")),
  );
  if (!css) {
    throw new Error(
      'No CSS file here has `@import "tailwindcss"`. Set up Tailwind CSS 4 first: https://tailwindcss.com/docs/installation',
    );
  }
  const wanted = [
    "@enqop/livery/styles.css",
    ...(theme && theme !== "enqop" ? [`@enqop/livery/themes/${theme}.css`] : []),
  ];
  let source = readFileSync(css, "utf8");
  for (const path of wanted.filter((path) => !source.includes(path))) {
    const imports = [...source.matchAll(/@import\s+[^;]+;/g)];
    const after = imports.findLast((match) => /tailwindcss|@enqop\/livery/.test(match[0])) ?? imports.at(-1);
    const at = (after?.index ?? 0) + (after?.[0].length ?? 0);
    source = `${source.slice(0, at)}\n@import "${path}";${source.slice(at)}`;
  }
  write(css, source, "imports the styles");

  if (options.agents) {
    const agents = join(root, "AGENTS.md");
    const before = existsSync(agents) ? readFileSync(agents, "utf8") : "";
    const block = new RegExp(`${START}[\\s\\S]*?${END}`);
    const after = block.test(before)
      ? before.replace(block, () => guide)
      : `${before.trimEnd()}\n\n${guide}\n`.trimStart();
    write(agents, after, "tells coding agents how to use Livery");

    const claude = join(root, "CLAUDE.md");
    const notes = existsSync(claude) ? readFileSync(claude, "utf8") : "";
    if (!notes.includes("AGENTS.md")) {
      write(claude, `${notes.trimEnd()}\n\n@AGENTS.md\n`.trimStart(), "points Claude Code to AGENTS.md");
    }

    for (const folder of [".agents/skills", ".claude/skills"]) {
      for (const skill of readdirSync(join(packageRoot, "skills"))) {
        const target = join(root, folder, skill);
        const from = join(packageRoot, "skills", skill);
        const same =
          existsSync(join(target, "SKILL.md")) &&
          readFileSync(join(target, "SKILL.md"), "utf8") === readFileSync(join(from, "SKILL.md"), "utf8");
        if (same) continue;
        mkdirSync(target, { recursive: true });
        cpSync(from, target, { recursive: true });
        changes.push({ file: relative(root, target), what: "skill" });
      }
    }
  }
  return changes;
}
