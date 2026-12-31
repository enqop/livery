import { fontsOf, type Recipe } from "../theme/index";

/** Font files, asked for when a theme starts to use them. A bundler turns each into its own file. */
const files: Record<string, () => Promise<unknown>> = {
  "mona-sans": () => import("@fontsource-variable/mona-sans/wdth.css"),
  "instrument-sans": () =>
    Promise.all([
      import("@fontsource-variable/instrument-sans/wght.css"),
      import("@fontsource-variable/instrument-sans/wght-italic.css"),
    ]),
  figtree: () => import("@fontsource-variable/figtree/index.css"),
  jost: () => import("@fontsource-variable/jost/index.css"),
  "atkinson-hyperlegible-next": () => import("@fontsource-variable/atkinson-hyperlegible-next/index.css"),
  "special-gothic": () => import("@fontsource-variable/special-gothic/wdth.css"),
  "funnel-sans": () => import("@fontsource-variable/funnel-sans/index.css"),
  newsreader: () => import("@fontsource-variable/newsreader/opsz.css"),
  "martian-mono": () => import("@fontsource-variable/martian-mono/wdth.css"),
  "commit-mono": () => import("@fontsource-variable/commit-mono/index.css"),
};

const asked = new Set<string>();

function loadFaces(names: Iterable<string>) {
  for (const name of names) {
    if (asked.has(name)) continue;
    asked.add(name);
    // Without the file the device's own typeface shows, which is no reason to stop.
    files[name]?.().catch(() => {});
  }
}

export const loadFacesOf = (recipe: Recipe) => loadFaces(fontsOf(recipe));
export const loadAllFaces = () => loadFaces(Object.keys(files));
