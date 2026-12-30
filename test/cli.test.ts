import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkFile, type Rule } from "../src/cli/rules.js";
import { createTheme, fromCode, readTokens, toCode } from "../src/theme/index.js";

const repo = new URL("..", import.meta.url).pathname;
const defaults = readTokens(readFileSync(join(repo, "src/styles/tokens.css"), "utf8"), () => true);
const found = (source: string, file = "page.tsx") =>
  checkFile(file, source, defaults).map(({ rule }) => rule as Rule);

describe("check", () => {
  const wrong: [Rule, string][] = [
    ["palette", `<p className="bg-blue-500" />`],
    ["palette", `<p className="hover:text-gray-400/80" />`],
    ["palette", `<p className={cn("border-white", x)} />`],
    ["raw-color", `<p className="bg-[#ff0000]" />`],
    ["raw-color", `<p style={{ color: "rgb(0 0 0)" }} />`],
    ["dark-color", `<p className="dark:bg-card" />`],
    ["dark-color", `<p className="dark:hover:bg-neutral-900" />`],
    ["native-control", `<button type="button">Save</button>`],
    ["native-control", `<select name="a" />`],
    ["clickable", `<div className="a" onClick={() => open()}>Open</div>`],
    ["focus-style", `<a className="outline-none" href="/">Home</a>`],
    ["font-size", `<p className="text-[13px]" />`],
    ["depth", `<p className="shadow-lg" />`],
    ["depth", `<p className="rounded-2xl" />`],
  ];
  for (const [rule, source] of wrong) test(`${rule}: ${source}`, () => expect(found(source)).toEqual([rule]));

  const right = [
    `<p className="bg-card text-muted-foreground border-input rounded-surface shadow-overlay" />`,
    `<Button onClick={() => save()}>Save</Button>`,
    `<p className="dark:hidden rounded-full rounded-none" />`,
    `<a className="outline-none focus-visible:outline-2" href="/">Home</a>`,
    `<p className="text-center text-balance text-ellipsis" />`,
    `<a href="#fff">A link that looks like a colour</a>`,
    `// a comment about bg-blue-500 and <button>`,
    `<input type="hidden" name="token" />`,
    `const price = list[0] < button.length;`,
    `{/* livery-allow font-size: the price is the whole page */}\n<p className="text-[13rem]" />`,
  ];
  for (const source of right) test(`fine: ${source}`, () => expect(found(source)).toEqual([]));

  test("says where", () => {
    const [problem] = checkFile("page.tsx", `<div>\n  <p className="bg-blue-500" />\n</div>`, defaults);
    expect(problem).toMatchObject({ line: 2, column: 17, found: "bg-blue-500" });
  });

  test("a reason for one rule doesn't excuse another", () => {
    expect(found(`{/* livery-allow depth: a photo */}\n<p className="rounded-2xl bg-blue-500" />`)).toEqual([
      "palette",
    ]);
  });

  test("reads a theme, but leaves a small adjustment alone", () => {
    const css = createTheme({ name: "moss", primary: "#0b6e4f", signal: "#ffb238" });
    expect(found(css, "moss.css")).toEqual([]);
    expect(found(css.replace(/--foreground:[^;]+;/, "--foreground: #cccccc;"), "moss.css")).toContain(
      "theme",
    );
    expect(found(`[data-theme="dusk"] { --surface-radius: 1rem; }`, "app.css")).toEqual([]);
  });
});

describe("theme", () => {
  let folder = "";
  beforeAll(() => {
    folder = mkdtempSync(join(tmpdir(), "enqop-livery-theme-"));
  });
  afterAll(() => rmSync(folder, { recursive: true, force: true }));

  const run = (...args: string[]) => {
    const { exitCode, stdout, stderr } = Bun.spawnSync(
      [process.execPath, join(repo, "src/cli/index.ts"), "theme", ...args],
      { cwd: folder, stdout: "pipe", stderr: "pipe" },
    );
    return { exitCode, said: `${stdout}${stderr}` };
  };
  const recipe = (file: string) =>
    fromCode(/--recipe: "([^"]+)"/.exec(readFileSync(join(folder, file), "utf8"))?.[1] ?? "");

  test("makes one, and changes it later", () => {
    expect(run("moss", "--signal", "#ffb238", "--grip", "#ee7c4b", "--hold", "solid").exitCode).toBe(0);
    expect(recipe("moss.css")).toMatchObject({
      name: "moss",
      signal: "#ffb238",
      grip: "#ee7c4b",
      hold: "solid",
    });
    expect(run("moss.css", "--radius", "0.2").exitCode).toBe(0);
    expect(recipe("moss.css")).toMatchObject({ signal: "#ffb238", radius: 0.2 });
  });

  test("starts from one of ours, or from a code", () => {
    expect(run("night", "--from", "relay", "--signal", "#19a075").exitCode).toBe(0);
    expect(recipe("night.css")).toMatchObject({ name: "night", signal: "#19a075", display: "martian-mono" });
    expect(run(`https://example.com/#theme=${toCode({ name: "fern", signal: "#19a075" })}`).exitCode).toBe(0);
    expect(recipe("fern.css").name).toBe("fern");
  });

  test("doesn't write over work, and says what is wrong", () => {
    expect(run("moss", "--signal", "#19a075").exitCode).toBe(1);
    expect(run("odd", "--signal", "#19a075", "--depth", "deep").said).toContain("soft");
    expect(run("none").exitCode).toBe(1);
  });
});

test("the skills follow the standard", () => {
  for (const folder of ["skills", ".agents/skills"]) {
    for (const name of readdirSync(join(repo, folder))) {
      const [, head = ""] = readFileSync(join(repo, folder, name, "SKILL.md"), "utf8").split("---");
      const description = /description: (.*)/.exec(head)?.[1] ?? "";
      expect(/name: (.*)/.exec(head)?.[1]).toBe(name);
      expect(description.length).toBeGreaterThan(80);
      expect(description.length).toBeLessThanOrEqual(1024);
      expect(description).not.toMatch(/[<>]/);
    }
  }
});
