import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

/** The colours of the Enqop theme, as hex because Storybook can't read CSS variables. */
const palettes = {
  light: {
    page: "#f7f4f8",
    card: "#ffffff",
    ink: "#23122d",
    quiet: "#64566e",
    line: "#dfd9e4",
    edge: "#8e8298",
    muted: "#eeeaf2",
  },
  dark: {
    page: "#150a1b",
    card: "#201327",
    ink: "#f3eef6",
    quiet: "#b4a9bd",
    line: "#3c2d45",
    edge: "#7d6d88",
    muted: "#2c1f35",
  },
};
type Mode = keyof typeof palettes;

function frame(mode: Mode) {
  const { page, card, ink, quiet, line, edge, muted } = palettes[mode];
  return create({
    base: mode,
    brandTitle: "Enqop UI",
    brandImage: `./wordmark-${mode}.svg`,
    brandUrl: "./",
    fontBase: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif',
    fontCode: '"Commit Mono", ui-monospace, Menlo, Consolas, monospace',
    colorPrimary: ink,
    colorSecondary: mode === "light" ? "#5b3a70" : "#c9a7dd",
    appBg: page,
    appContentBg: card,
    appPreviewBg: page,
    appBorderColor: line,
    appBorderRadius: 10,
    textColor: ink,
    textInverseColor: page,
    textMutedColor: quiet,
    barBg: card,
    barTextColor: quiet,
    barHoverColor: ink,
    barSelectedColor: ink,
    buttonBg: card,
    buttonBorder: edge,
    booleanBg: muted,
    booleanSelectedBg: card,
    inputBg: card,
    inputBorder: edge,
    inputTextColor: ink,
    inputBorderRadius: 8,
  });
}

const device: Mode = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const stems = (mode: Mode) => document.documentElement.style.setProperty("--stem", palettes[mode].ink);
stems(device);
addons.setConfig({
  theme: frame(device),
  sidebar: { showRoots: true },
  layoutCustomisations: {
    // A whole page has nothing to set, and needs the room.
    showPanel: ({ storyId }, usual) => (/^(?:examples|start)-/.test(storyId ?? "") ? false : usual),
  },
});

/** The frame follows the light and dark button in the toolbar. */
addons.register("enqop-ui", (api) => {
  let mode = device;
  const follow = ({ globals }: { globals: Record<string, unknown> }) => {
    const next = globals.mode === "dark" ? "dark" : "light";
    if (next === mode) return;
    mode = next;
    stems(mode);
    api.setOptions({ theme: frame(mode) });
  };
  api.on("setGlobals", follow);
  api.on("globalsUpdated", follow);
});
