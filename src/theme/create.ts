import { chartColors } from "./charts.js";
import { type Color, contrast, formatColor, mix, parseColor, toGamut } from "./color.js";

export interface ThemeOptions {
  /** Lowercase letters, digits and hyphens. Becomes `[data-theme="name"]`. */
  name: string;
  /** The colour of the main action. Any hex or `oklch()` colour. */
  primary: string;
  /** The colour of what is current or live. Pick one that is easy to tell from `primary`. */
  signal: string;
  /** How much of the primary hue goes into greys, pages and text. 0 to 1. @default 0.5 */
  tint?: number;
  /** @default "soft" */
  shape?: "square" | "crisp" | "soft" | "round" | "pill";
  /** @default "round" */
  corner?: "round" | "squircle" | "bevel" | "notch";
  /** `hard` draws solid edges under buttons that travel when pressed. @default "flat" */
  depth?: "flat" | "soft" | "hard";
  /** @default "hairline" */
  border?: "hairline" | "bold";
  /** @default "regular" */
  density?: "compact" | "regular" | "roomy";
  /** @default "regular" */
  motion?: "quick" | "regular" | "springy";
  /** CSS font-family lists. Load the fonts yourself. */
  fonts?: { body?: string; display?: string; code?: string };
  /** Weight of headings. @default 600 */
  displayWeight?: number;
}

const color = (l: number, c: number, h: number): Color => toGamut({ l, c, h, a: 1 });

/** Moves the lightness until `least` holds against every colour in `on`. */
function solve(start: Color, on: Color[], least: number, direction: "darker" | "lighter"): Color {
  let current = start;
  const step = direction === "darker" ? -0.005 : 0.005;
  const passes = (candidate: Color) => on.every((surface) => contrast(candidate, surface) >= least);
  while (!passes(current) && current.l + step > 0 && current.l + step < 1) {
    current = toGamut({ ...start, l: current.l + step });
  }
  return current;
}

/** The better of two text colours on a fill, and the fill moved until the text is readable. */
function fill(start: Color, dark: Color, light: Color): { fill: Color; text: Color } {
  const useDark = contrast(dark, start) >= contrast(light, start) || start.l > 0.68;
  const text = useDark ? dark : light;
  return { fill: solve(start, [text], 4.6, useDark ? "lighter" : "darker"), text };
}

const shapes = {
  square: ["0rem", "0rem"],
  crisp: ["0.25rem", "0.375rem"],
  soft: ["0.625rem", "1rem"],
  round: ["0.875rem", "1.5rem"],
  pill: ["62.5rem", "1.5rem"],
} as const;

const densities = {
  compact: ["0.22rem", "2.125rem"],
  regular: ["0.25rem", "2.5rem"],
  roomy: ["0.265rem", "2.75rem"],
} as const;

const motions = {
  quick: ["60ms", "110ms", "200ms"],
  regular: ["110ms", "190ms", "340ms"],
  springy: ["120ms", "240ms", "440ms"],
} as const;

/**
 * Works out a whole theme from two colours and a few choices. Text always reaches 4.5:1 and
 * edges 3:1, in light and in dark. Returns the CSS file.
 */
export function createTheme(options: ThemeOptions): string {
  const primary = parseColor(options.primary);
  const signal = parseColor(options.signal);
  if (!/^[a-z][a-z0-9-]*$/.test(options.name)) {
    throw new Error(`"${options.name}" can't be a theme name. Use lowercase letters, digits and hyphens.`);
  }
  if (!primary) throw new Error(`Can't read the primary colour "${options.primary}".`);
  if (!signal) throw new Error(`Can't read the signal colour "${options.signal}".`);

  const allowed: [string | undefined, string[]][] = [
    [options.shape, Object.keys(shapes)],
    [options.density, Object.keys(densities)],
    [options.motion, Object.keys(motions)],
    [options.corner, ["round", "squircle", "bevel", "notch"]],
    [options.depth, ["flat", "soft", "hard"]],
    [options.border, ["hairline", "bold"]],
  ];
  for (const [value, names] of allowed) {
    if (value !== undefined && !names.includes(value)) {
      throw new Error(`"${value}" isn't one of ${names.join(", ")}.`);
    }
  }

  const tint = Math.min(1, Math.max(0, options.tint ?? 0.5));
  // A grey primary has no hue of its own, so the greys lean toward the signal's.
  const hue = primary.c > 0.02 ? primary.h : signal.h;
  const grey = (l: number, c: number) => color(l, c * tint, hue);

  const light = {
    background: grey(0.97, 0.014),
    foreground: grey(0.22, 0.1),
    card: color(1, 0, 0),
    popover: color(1, 0, 0),
    muted: grey(0.94, 0.024),
    border: grey(0.89, 0.032),
    secondary: grey(0.915, 0.042),
  };
  const dark = {
    background: grey(0.17, 0.07),
    foreground: grey(0.955, 0.024),
    card: grey(0.215, 0.08),
    popover: grey(0.245, 0.084),
    muted: grey(0.265, 0.086),
    border: grey(0.33, 0.088),
    secondary: grey(0.315, 0.096),
  };
  const lightSurfaces = [light.background, light.card, light.muted];
  const darkSurfaces = [dark.background, dark.card, dark.popover, dark.muted];
  const ink = grey(0.2, 0.09);
  const paper = grey(0.99, 0.006);

  // The primary has to be readable as a button and visible on the page.
  const lightPrimary = fill(solve(primary, [light.background], 3.1, "darker"), ink, paper);
  const darkStart =
    primary.c > 0.02
      ? { ...primary, l: Math.max(primary.l, 0.74), c: Math.min(primary.c, 0.17) }
      : grey(0.955, 0.024);
  const darkPrimary = fill(
    solve(toGamut(darkStart), [dark.background, dark.card], 3.1, "lighter"),
    ink,
    paper,
  );
  const lightSignal = fill(toGamut(signal), ink, paper);
  const darkSignal = fill(solve(toGamut(signal), [dark.card], 3, "lighter"), ink, paper);

  const signalSoft = {
    light: mix(lightSignal.fill, 0.26, light.card),
    dark: mix(darkSignal.fill, 0.17, dark.card),
  };
  const mutedText = {
    light: solve(grey(0.5, 0.08), [...lightSurfaces, signalSoft.light], 4.7, "darker"),
    dark: solve(grey(0.72, 0.06), [...darkSurfaces, signalSoft.dark], 4.7, "lighter"),
  };
  const input = {
    light: solve(grey(0.66, 0.07), lightSurfaces.slice(0, 2), 3.1, "darker"),
    dark: solve(grey(0.5, 0.09), darkSurfaces.slice(0, 2), 3.1, "lighter"),
  };

  const tone = (hueOf: number, chroma: number, lightness = 0.55) => ({
    light: color(lightness, chroma, hueOf),
    dark: color(0.77, chroma * 0.92, hueOf),
  });
  const destructive = {
    light: fill(color(0.55, 0.2, 25), ink, color(1, 0, 0)),
    dark: fill(color(0.71, 0.17, 23), ink, paper),
  };
  const success = tone(158, 0.13);
  const warning = tone(65, 0.155, 0.72);
  const info = tone(245, 0.14, 0.53);

  const charts = chartColors({
    start: Math.round(primary.c > 0.02 ? primary.h : (signal.h + 180) % 360),
    avoid: signal.c > 0.02 ? signal.h : undefined,
    cards: { light: light.card, dark: dark.card },
  });

  const shape = shapes[options.shape ?? "soft"];
  const [spacing, height] = densities[options.density ?? "regular"];
  const [fast, base, slow] = motions[options.motion ?? "regular"];
  const depth = options.depth ?? "flat";
  const corner = options.corner ?? "round";
  const both = (one: Color, two: Color) => {
    const [a, b] = [formatColor(one), formatColor(two)];
    return a === b ? a : `light-dark(${a}, ${b})`;
  };

  const edge = `light-dark(${formatColor({ ...light.foreground, a: 0.35 })}, ${formatColor({ ...grey(0.1, 0.05), a: 0.8 })})`;
  const shade = (a: number) => formatColor({ ...grey(0.2, 0.09), a });

  const groups: [string, [string, string][]][] = [
    [
      "Colour: light-dark(light, dark)",
      [
        ["background", both(light.background, dark.background)],
        ["foreground", both(light.foreground, dark.foreground)],
        ["card", both(light.card, dark.card)],
        ["popover", both(light.popover, dark.popover)],
        ["muted", both(light.muted, dark.muted)],
        ["muted-foreground", both(mutedText.light, mutedText.dark)],
        ...(options.border === "bold"
          ? ([
              ["border", both(light.foreground, mix(dark.foreground, 0.55, dark.card))],
              ["separator", both(light.border, dark.border)],
            ] as [string, string][])
          : ([["border", both(light.border, dark.border)]] as [string, string][])),
        [
          "input",
          options.border === "bold" ? both(light.foreground, input.dark) : both(input.light, input.dark),
        ],
        ["primary", both(lightPrimary.fill, darkPrimary.fill)],
        ["primary-foreground", both(lightPrimary.text, darkPrimary.text)],
        ["secondary", both(light.secondary, dark.secondary)],
        ["signal", both(lightSignal.fill, darkSignal.fill)],
        ["signal-foreground", both(lightSignal.text, darkSignal.text)],
        ["destructive", both(destructive.light.fill, destructive.dark.fill)],
        ["destructive-foreground", both(destructive.light.text, destructive.dark.text)],
        ["success", both(success.light, success.dark)],
        ["warning", both(warning.light, warning.dark)],
        ["info", both(info.light, info.dark)],
        ...charts.map((chart, index): [string, string] => [
          `chart-${index + 1}`,
          both(chart.light, chart.dark),
        ]),
      ],
    ],
    [
      "Shape",
      [
        ["control-radius", shape[0]],
        ["surface-radius", shape[1]],
        ["corner", corner],
        ["border-width", options.border === "bold" ? "1.5px" : "1px"],
        ...(options.shape === "pill"
          ? ([
              ["hold-radius", "62.5rem"],
              ["hold-stem-height", "36%"],
            ] as [string, string][])
          : []),
      ],
    ],
    [
      "Depth",
      [
        ...(depth === "hard"
          ? ([
              ["depth-control", `0 3px 0 ${edge}`],
              ["depth-surface", `0 3px 0 ${edge}`],
              ["depth-overlay", `0 6px 0 ${edge}`],
              ["press-shift", "3px"],
            ] as [string, string][])
          : depth === "soft"
            ? ([
                ["depth-control", `0 1px 2px ${shade(0.1)}`],
                ["depth-surface", `0 1px 2px ${shade(0.06)}, 0 8px 24px -12px ${shade(0.16)}`],
                ["depth-overlay", `0 2px 6px ${shade(0.1)}, 0 24px 56px -16px ${shade(0.36)}`],
                ["press-shift", "1px"],
              ] as [string, string][])
            : ([
                ["depth-overlay", `0 1px 2px ${shade(0.08)}, 0 12px 32px -8px ${shade(0.24)}`],
                ["press-shift", "0px"],
                ["press-scale", "0.97"],
              ] as [string, string][])),
      ],
    ],
    [
      "Type",
      [
        ...(options.fonts?.body ? ([["font-body", options.fonts.body]] as [string, string][]) : []),
        ...(options.fonts?.display ? ([["font-display", options.fonts.display]] as [string, string][]) : []),
        ...(options.fonts?.code ? ([["font-code", options.fonts.code]] as [string, string][]) : []),
        ["display-weight", String(options.displayWeight ?? 600)],
      ],
    ],
    [
      "Density",
      [
        ["spacing", spacing],
        ["control-height", height],
      ],
    ],
    [
      "Motion",
      [
        ["duration-fast", fast],
        ["duration-base", base],
        ["duration-slow", slow],
        ...(options.motion === "springy"
          ? ([
              [
                "ease-settle",
                "linear(0, 0.35 11%, 0.72 21%, 0.96 31%, 1.045 40%, 1.06 48%, 1.03 60%, 1.005 74%, 1)",
              ],
            ] as [string, string][])
          : []),
      ],
    ],
  ];

  const body = groups
    .map(
      ([title, tokens]) =>
        `    /* ${title} */\n${tokens.map(([name, value]) => `    --${name}: ${value};`).join("\n")}`,
    )
    .join("\n\n");
  // Without the condition, build tools rewrite light-dark() for older browsers. See `tokens.css`.
  return `@supports (color: light-dark(white, black)) {\n  [data-theme="${options.name}"] {\n${body}\n  }\n}\n`;
}
