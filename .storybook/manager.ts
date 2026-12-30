import { addons } from "storybook/manager-api";
import { frame, LOOK, type Look } from "../stories/docs/kit/frame";

/** Enqop in light, for the moment before the page has said what it looks like. */
const first: Look = {
  mode: "light",
  page: "#f5f7f6",
  card: "#ffffff",
  ink: "#0e1a15",
  quiet: "#575e5b",
  line: "#eaedec",
  edge: "#828a86",
  muted: "#eef1ef",
  signal: "#0e855c",
  hold: "#162b24",
  onHold: "#fdfefd",
  stem: "#0e855c",
  stemWidth: "0px",
  stemHeight: "100%",
  holdRadius: "0.875rem",
  fontBase: '"Mona Sans", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"Commit Mono", ui-monospace, Menlo, Consolas, monospace',
};

/** The last look of this tab, so that a reload starts with it. */
function remembered(): Look {
  try {
    return { ...first, ...JSON.parse(sessionStorage.getItem(LOOK) ?? "{}") };
  } catch {
    return first;
  }
}

let wordmark = "";

/** Dresses the sidebar and the bars in the theme of the page they surround. */
function dress(look: Look) {
  const { style } = document.documentElement;
  style.setProperty("--hold", look.hold);
  style.setProperty("--on-hold", look.onHold);
  style.setProperty("--hover", `color-mix(in oklab, ${look.ink} 7%, transparent)`);
  style.setProperty("--stem", look.stem);
  style.setProperty("--stem-width", look.stemWidth);
  style.setProperty("--stem-height", look.stemHeight);
  style.setProperty("--hold-radius", look.holdRadius);
  const drawing = wordmark.replaceAll("#f3f3f3", look.ink).replaceAll("#ffd026", look.signal);
  return frame(look, {
    brandTitle: "Enqop UI",
    brandUrl: "./",
    brandImage: drawing ? `data:image/svg+xml,${encodeURIComponent(drawing)}` : `./wordmark-${look.mode}.svg`,
  });
}

let look = remembered();
addons.setConfig({
  theme: dress(look),
  sidebar: { showRoots: true },
  layoutCustomisations: {
    // A whole page has nothing to set, and needs the room.
    showPanel: ({ storyId }, usual) => (/^(?:examples|start)-/.test(storyId ?? "") ? false : usual),
  },
});

addons.register("enqop-ui", (api) => {
  const update = () => api.setOptions({ theme: dress(look) });
  api.on(LOOK, (next: Look) => {
    if (JSON.stringify(next) === JSON.stringify(look)) return;
    look = next;
    try {
      sessionStorage.setItem(LOOK, JSON.stringify(look));
    } catch {
      // Storage can be blocked. A reload then starts in Enqop.
    }
    update();
  });
  fetch("./wordmark-dark.svg")
    .then((response) => (response.ok ? response.text() : ""))
    .then((drawing) => {
      wordmark = drawing;
      update();
    })
    .catch(() => {});
});
