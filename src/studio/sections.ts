import type { Recipe } from "../theme/index.js";

export type Setting = Exclude<keyof Recipe, "name">;

/** The studio's tabs. Each can be kept while everything else changes. */
export const sections = [
  {
    id: "colour",
    label: "Colour",
    keys: ["signal", "primary", "grip", "base", "tint", "day", "night", "contrast"],
  },
  { id: "surface", label: "Surface", keys: ["depth", "lift", "edges", "canvas", "header", "glass"] },
  { id: "shape", label: "Shape", keys: ["hold", "corner", "radius"] },
  { id: "type", label: "Type", keys: ["display", "body", "code", "scale", "weight", "width"] },
  { id: "pace", label: "Pace", keys: ["density", "motion"] },
] as const satisfies readonly { id: string; label: string; keys: readonly Setting[] }[];

export type SectionId = (typeof sections)[number]["id"];

/** `next`, except for what is kept. */
export function keep(now: Recipe, next: Recipe, kept: ReadonlySet<SectionId>): Recipe {
  const result: Record<string, unknown> = { ...next };
  for (const { id, keys } of sections) {
    if (kept.has(id)) for (const key of keys) result[key] = now[key];
  }
  return result as unknown as Recipe;
}

/** Which settings change a token, the most direct one first. */
const reach: [RegExp, Setting[]][] = [
  [/^signal/, ["signal"]],
  [/^hold/, ["hold", "signal"]],
  [/^gauge/, ["hold", "signal"]],
  [/^primary/, ["primary"]],
  [/^link$/, ["primary"]],
  [/^grip$/, ["grip"]],
  [/^chart/, ["primary", "signal"]],
  [/^font-display$|^display-/, ["display", "weight", "width"]],
  [/^size-/, ["scale", "display"]],
  [/^font-code$/, ["code"]],
  [/^(depth|sheen|press)-/, ["depth", "lift"]],
  [/^frost$/, ["glass"]],
  [/^card-header/, ["header"]],
  [/^(control|surface)-radius$|^corner$/, ["radius", "corner"]],
  [/^(border|separator|edge|border-width)$/, ["edges", "contrast"]],
  [/^canvas/, ["canvas"]],
  [/^font-body$|^label-weight$/, ["body"]],
  [/^input$/, ["contrast"]],
  [/^(background|card|popover|muted|secondary|field)$/, ["base", "tint", "day", "night"]],
  [/^(foreground|muted-foreground|card-foreground|popover-foreground)$/, ["contrast"]],
  [/^(spacing|control-height|ui-text)$/, ["density"]],
  [/^(duration|ease|enter)-/, ["motion"]],
];

/** What the settings behind these tokens are, in the order of the studio. */
export function settingsOf(tokens: Iterable<string>): Setting[] {
  const found = new Set<Setting>();
  const names = [...tokens];
  for (const [pattern, settings] of reach) {
    if (names.some((name) => pattern.test(name))) for (const setting of settings) found.add(setting);
  }
  return [...found];
}
