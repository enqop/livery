/** Writes `src/styles/themes/*.css` from the recipes in `src/theme/recipe.ts`. */
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createTheme } from "../src/theme/create.js";
import { recipes } from "../src/theme/recipe.js";

const folder = new URL("../src/styles/themes/", import.meta.url);
const source = readFileSync(new URL("../src/theme/recipe.ts", import.meta.url), "utf8");

/** The file of one theme. The comment above its recipe opens it. */
export function themeFile(name: keyof typeof recipes) {
  const about = new RegExp(`/\\*\\* (.+) \\*/\\n  ${name}: \\{`).exec(source)?.[1] ?? "";
  const css = createTheme(recipes[name], {
    fonts: "../fonts",
    // Enqop is what a page looks like before it names a theme.
    selector: name === "enqop" ? ':root:not([data-theme]),\n  [data-theme="enqop"]' : undefined,
  });
  const [imports = "", rules = ""] = css.split("\n\n@supports");
  const block = `@supports${rules}`.trimEnd().replace(/^(?=.)/gm, "  ");
  return `/* ${name}: ${about}\n * Made by \`bun run themes\` from src/theme/recipe.ts. Change it there. */\n${imports}\n\n@layer theme {\n${block}\n}\n`;
}

if (import.meta.main) {
  for (const file of readdirSync(folder))
    if (!(file.replace(".css", "") in recipes)) rmSync(new URL(file, folder));
  for (const name of Object.keys(recipes) as (keyof typeof recipes)[]) {
    writeFileSync(new URL(`${name}.css`, folder), themeFile(name));
  }
  console.log(`Wrote ${Object.keys(recipes).length} themes.`);
}
