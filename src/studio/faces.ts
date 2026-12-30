import { fontsOf, type Recipe } from "../theme/index.js";

/** Font files, asked for when a theme starts to use them. A bundler turns each into its own file. */
const files: Record<string, () => Promise<unknown>> = {
  "mona-sans": () => import("../styles/fonts/mona-sans.css"),
  "instrument-sans": () => import("../styles/fonts/instrument-sans.css"),
  figtree: () => import("../styles/fonts/figtree.css"),
  jost: () => import("../styles/fonts/jost.css"),
  "atkinson-hyperlegible-next": () => import("../styles/fonts/atkinson-hyperlegible-next.css"),
  "special-gothic": () => import("../styles/fonts/special-gothic.css"),
  "funnel-sans": () => import("../styles/fonts/funnel-sans.css"),
  newsreader: () => import("../styles/fonts/newsreader.css"),
  "martian-mono": () => import("../styles/fonts/martian-mono.css"),
  "commit-mono": () => import("../styles/fonts/commit-mono.css"),
};

const asked = new Set<string>();

export function loadFaces(names: Iterable<string>) {
  for (const name of names) {
    if (asked.has(name)) continue;
    asked.add(name);
    // Without the file the device's own typeface shows, which is no reason to stop.
    files[name]?.().catch(() => {});
  }
}

export const loadFacesOf = (recipe: Recipe) => loadFaces(fontsOf(recipe));
export const loadAllFaces = () => loadFaces(Object.keys(files));
