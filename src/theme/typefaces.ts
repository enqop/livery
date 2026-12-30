/** The typefaces that come with the package, and how each one likes to be set. */

export interface Typeface {
  label: string;
  /** The CSS font-family list. */
  stack: string;
  /** What headings get when a recipe doesn't say. */
  weight: number;
  width: number;
  /** Letter spacing of the largest heading, in em. Smaller headings get less. */
  tracking: number;
  leading: number;
  /** Evens out faces that look small or large for their size. */
  size: number;
  /** The weights and widths the file can draw. */
  weights: readonly [number, number];
  widths: readonly [number, number];
}

const sans = "ui-sans-serif, system-ui, sans-serif";
const mono = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';
const plain = {
  weight: 600,
  width: 100,
  tracking: -0.028,
  leading: 1.08,
  size: 1,
  weights: [100, 900],
  widths: [100, 100],
} as const;

export const typefaces = {
  "mona-sans": {
    ...plain,
    label: "Mona Sans",
    stack: `"Mona Sans", ${sans}`,
    weight: 560,
    width: 106,
    tracking: -0.036,
    leading: 1.04,
    weights: [200, 900],
    widths: [75, 125],
  },
  "instrument-sans": {
    ...plain,
    label: "Instrument Sans",
    stack: `"Instrument Sans", ${sans}`,
    tracking: -0.034,
    weights: [400, 700],
  },
  figtree: {
    ...plain,
    label: "Figtree",
    stack: `"Figtree", ${sans}`,
    weight: 640,
    tracking: -0.03,
    leading: 1.06,
    weights: [300, 900],
  },
  jost: {
    ...plain,
    label: "Jost",
    stack: `"Jost", "Century Gothic", Futura, ${sans}`,
    weight: 480,
    tracking: -0.024,
    leading: 1.06,
    size: 1.06,
  },
  "atkinson-hyperlegible-next": {
    ...plain,
    label: "Atkinson Hyperlegible",
    stack: `"Atkinson Hyperlegible Next", ${sans}`,
    weights: [200, 800],
  },
  "special-gothic": {
    ...plain,
    label: "Special Gothic",
    stack: `"Special Gothic", "Arial Narrow", ${sans}`,
    weight: 640,
    width: 76,
    tracking: -0.012,
    leading: 1,
    size: 1.14,
    weights: [400, 700],
    widths: [75, 125],
  },
  "funnel-sans": {
    ...plain,
    label: "Funnel Sans",
    stack: `"Funnel Sans", ${sans}`,
    weights: [300, 800],
  },
  newsreader: {
    ...plain,
    label: "Newsreader",
    stack: `"Newsreader", "Iowan Old Style", Georgia, ui-serif, serif`,
    weight: 400,
    tracking: -0.026,
    leading: 1.02,
    size: 1.12,
    weights: [200, 800],
  },
  "martian-mono": {
    ...plain,
    label: "Martian Mono",
    stack: `"Martian Mono", ${mono}`,
    weight: 560,
    width: 75,
    tracking: -0.05,
    leading: 1.12,
    size: 0.86,
    weights: [100, 800],
    widths: [75, 112.5],
  },
  "commit-mono": {
    ...plain,
    label: "Commit Mono",
    stack: `"Commit Mono", ${mono}`,
    weight: 600,
    tracking: -0.04,
    size: 0.9,
    weights: [200, 700],
  },
  system: { ...plain, label: "The device's own", stack: sans },
} satisfies Record<string, Typeface>;

export type TypefaceName = keyof typeof typefaces;

/** A typeface by its name here, or any CSS font-family list. */
export function typeface(name: string): Typeface {
  return (typefaces as Record<string, Typeface>)[name] ?? { ...plain, label: name, stack: name };
}
