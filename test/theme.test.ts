import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { transform } from "lightningcss";
import { themeFile } from "../scripts/themes.js";
import { formatColor, toHex } from "../src/theme/color.js";
import {
  blend,
  checkTheme,
  complete,
  createTheme,
  fromCode,
  fromPixels,
  invent,
  mixAt,
  parseColor,
  places,
  readTokens,
  recipes,
  type ShippedTheme,
  themeNames,
  toCode,
} from "../src/theme/index.js";

const read = (path: string) => readFileSync(new URL(`../src/styles/${path}`, import.meta.url), "utf8");
const defaults = readTokens(read("tokens.css"), () => true);

for (const file of readdirSync(new URL("../src/styles/themes", import.meta.url))) {
  test(`${file} is complete and readable in light and dark`, () => {
    const css = read(`themes/${file}`);
    expect(themeNames(css)).toEqual([file.replace(".css", "")]);
    expect(
      checkTheme(
        readTokens(css, (s) => s.includes("data-theme")),
        defaults,
      ).map((f) => f.message),
    ).toEqual([]);
  });
}

test("a theme made from any two colours is readable", () => {
  const channel = (seed: number) =>
    Math.floor(((Math.sin(seed * 12.9898) * 43758.5453) % 1) * 128 + 128) % 256;
  const failures: string[] = [];
  for (let seed = 1; seed <= 400; seed++) {
    const hex = (offset: number) =>
      `#${[0, 1, 2]
        .map((i) =>
          channel(seed * 7 + offset + i)
            .toString(16)
            .padStart(2, "0"),
        )
        .join("")}`;
    const options = {
      name: "made",
      primary: hex(0),
      signal: hex(3),
      tint: (seed % 11) / 10,
      edges: seed % 2 ? "ink" : "line",
    } as const;
    const findings = checkTheme(
      readTokens(createTheme(options), () => true),
      defaults,
    );
    if (findings.length)
      failures.push(`${JSON.stringify(options)} ${findings.map((f) => f.message).join(" | ")}`);
  }
  expect(failures).toEqual([]);
}, 20_000);

test("extreme colours work too", () => {
  for (const primary of ["#000", "#fff", "#ff0", "#00f", "#808080"]) {
    for (const signal of ["#000", "#fff", "#0f0", "#808080"]) {
      const findings = checkTheme(
        readTokens(createTheme({ name: "x", primary, signal }), () => true),
        defaults,
      );
      expect(findings.map((f) => `${primary} ${signal} ${f.message}`)).toEqual([]);
    }
  }
});

test("colours survive reading and writing", () => {
  for (const hex of ["#fbcf31", "#23132f", "#ffffff", "#000000", "#3347c4"]) {
    const color = parseColor(hex);
    expect(color && toHex(color)).toBe(hex);
    const again = color && parseColor(formatColor(color));
    expect(again && toHex(again)).toBe(hex);
  }
});

test("build tools for older browsers leave light-dark() alone", () => {
  const files = [
    "tokens.css",
    ...readdirSync(new URL("../src/styles/themes", import.meta.url)).map((f) => `themes/${f}`),
  ];
  const sheets = [...files.map(read), createTheme({ name: "moss", primary: "#0b6e4f", signal: "#ffb238" })];
  for (const sheet of sheets) {
    const { code } = transform({
      filename: "theme.css",
      code: Buffer.from(sheet),
      targets: { chrome: 111 << 16, firefox: 114 << 16, safari: (16 << 16) | (4 << 8) },
    });
    expect(code.toString()).toContain("light-dark(");
    expect(code.toString()).not.toContain("--lightningcss-");
  }
});

const names = Object.keys(recipes) as ShippedTheme[];
/** The same numbers in every run, so a failure can be repeated. */
const dice = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const problems = (css: string) =>
  checkTheme(
    readTokens(css, () => true),
    defaults,
  ).map((finding) => finding.message);

test("the theme files are what the recipes say", () => {
  for (const name of names) {
    // The formatter breaks long values and drops zeros. That is the same CSS.
    const tidy = (value: string) => value.replace(/\s+/g, " ").replace(/(?<=\() | (?=\))/g, "");
    const tokens = (css: string) =>
      Object.fromEntries(
        Object.entries(readTokens(css, (selector) => selector.includes("data-theme"))).map(([key, value]) => [
          key,
          tidy(value).replace(/(\.\d*?)0+(?=\D|$)/g, "$1"),
        ]),
      );
    expect(tokens(read(`themes/${name}.css`))).toEqual(tokens(themeFile(name)));
  }
});

test("a recipe survives being written as a code", () => {
  for (const name of names)
    expect(complete(fromCode(toCode(recipes[name])))).toEqual(complete(recipes[name]));
  for (let seed = 1; seed <= 60; seed++) {
    const recipe = invent(dice(seed));
    const css = createTheme(recipe);
    expect(css).toContain(`--recipe: "${toCode(recipe)}"`);
    expect(createTheme(fromCode(toCode(recipe)))).toBe(css);
  }
  expect(() => fromCode("not a code")).toThrow();
});

test("a theme by chance, and every place on the map, is readable", () => {
  for (let seed = 1; seed <= 80; seed++) {
    const random = dice(seed);
    expect(problems(createTheme(invent(random)))).toEqual([]);
    expect(problems(createTheme(mixAt("between", random(), random())))).toEqual([]);
  }
}, 20_000);

test("a place on the map is the theme that is there", () => {
  for (const name of names) {
    const [x, y] = places[name];
    expect(mixAt(name, x, y).hold).toBe(complete(recipes[name]).hold);
    expect(blend(name, [{ recipe: recipes[name], weight: 1 }]).signal).toBe(recipes[name].signal);
  }
});

test("the colours of a picture become the colours of a theme", () => {
  const pixels = new Uint8ClampedArray(4 * 1000);
  for (let index = 0; index < 1000; index++) {
    const [red, green, blue] =
      index < 700 ? [244, 238, 226] : index < 920 ? [24, 38, 74] : ([240, 92, 40] as const);
    pixels.set([red ?? 0, green ?? 0, blue ?? 0, 255], index * 4);
  }
  const found = fromPixels(pixels);
  const hue = (hex = "") => parseColor(hex)?.h ?? 0;
  expect(Math.abs(hue(found.signal) - hue("#f05c28"))).toBeLessThan(12);
  expect(problems(createTheme({ name: "photo", signal: "#fff", ...found }))).toEqual([]);
});
