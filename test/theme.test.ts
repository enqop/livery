import { expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { transform } from "lightningcss";
import { formatColor, toHex } from "../src/theme/color.js";
import { checkTheme, createTheme, parseColor, readTokens, themeNames } from "../src/theme/index.js";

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
      border: seed % 2 ? "bold" : "hairline",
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
