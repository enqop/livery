import { type Color, contrast, difference, simulate, toGamut } from "./color.js";

/** What two series that can touch have to reach. */
export const chartLimits = { apart: 15, apartWhenColourBlind: 8, contrast: 3 } as const;

/** How far apart two series look, with full colour vision and with the worse of two kinds of colour blindness. */
export function chartDistance(one: Color, two: Color) {
  return {
    normal: difference(one, two),
    colourBlind: Math.min(
      difference(simulate(one, "protan"), simulate(two, "protan")),
      difference(simulate(one, "deutan"), simulate(two, "deutan")),
    ),
  };
}

interface Candidate {
  color: Color;
  protan: Color;
  deutan: Color;
}

const lightness = { light: [0.46, 0.53, 0.6, 0.67], dark: [0.5, 0.56, 0.62, 0.69] };

function candidate(l: number, hue: number, card: Color): Candidate | undefined {
  const color = toGamut({ l, c: 0.165, h: hue, a: 1 });
  if (color.c < 0.104 || contrast(color, card) < 3.05) return undefined;
  return { color, protan: simulate(color, "protan"), deutan: simulate(color, "deutan") };
}

/** Above 1, a pair is safe side by side. */
function quality(one: Candidate, two: Candidate) {
  return Math.min(
    difference(one.color, two.color) / 17,
    difference(one.protan, two.protan) / 10,
    difference(one.deutan, two.deutan) / 10,
  );
}

interface Path {
  hues: number[];
  light: Candidate[];
  dark: Candidate[];
  score: number;
}

/**
 * Five series colours that stay apart for people with and without colour blindness, in light and
 * in dark. The first has the hue `start`; a series keeps its hue in both modes. Hues near `avoid`,
 * the signal, are left out, so a line in a chart never looks like the current thing.
 */
export function chartColors({
  start,
  avoid,
  cards,
}: {
  start: number;
  avoid?: number;
  cards: { light: Color; dark: Color };
}): { light: Color; dark: Color }[] {
  const away = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
  const options = Array.from({ length: 24 }, (_, index) => (start + index * 15) % 360)
    .filter((hue) => hue === start || avoid === undefined || away(hue, avoid) > 22)
    .flatMap((hue) =>
      lightness.light.flatMap((light) => {
        const one = candidate(light, hue, cards.light);
        if (!one) return [];
        return lightness.dark.flatMap((dark) => {
          const two = candidate(dark, hue, cards.dark);
          return two ? [{ hue, light: one, dark: two }] : [];
        });
      }),
    );

  let paths: Path[] = options
    .filter((option) => option.hue === start)
    .map((option) => ({ hues: [option.hue], light: [option.light], dark: [option.dark], score: 9 }));
  if (paths.length === 0) return chartColors({ start: (start + 15) % 360, avoid, cards });

  for (let slot = 1; slot < 5; slot++) {
    const longer: Path[] = [];
    for (const path of paths) {
      for (const option of options) {
        if (path.hues.some((hue) => away(hue, option.hue) < 40)) continue;
        let score = path.score;
        for (let index = 0; index < slot && score > 0.4; index++) {
          // Neighbours touch in a stacked bar, so they count in full. The rest only cross.
          const weight = index === slot - 1 ? 1 : 1.7;
          const pair = Math.min(
            quality(path.light[index] as Candidate, option.light),
            quality(path.dark[index] as Candidate, option.dark),
          );
          score = Math.min(score, pair * weight);
        }
        longer.push({
          hues: [...path.hues, option.hue],
          light: [...path.light, option.light],
          dark: [...path.dark, option.dark],
          score,
        });
      }
    }
    paths = longer.sort((a, b) => b.score - a.score).slice(0, 30);
  }

  const best = paths[0] as Path;
  return best.light.map((light, index) => ({
    light: light.color,
    dark: (best.dark[index] as Candidate).color,
  }));
}
