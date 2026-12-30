import { onPreview, previewTheme, readMade } from "@enqop/livery/studio";
import { parseColor, recipes, toHex } from "@enqop/livery/theme";
import * as React from "react";
import { addons } from "storybook/preview-api";
import { over } from "../../../src/theme/color";
import { LOOK, type Look } from "./frame";

const root = document.documentElement;
const attributes = { attributes: true, attributeFilter: ["data-theme", "data-mode"] };

/** What the toolbar starts with: each example in its own theme, in light. */
export const initialGlobals = {
  theme: import.meta.env?.STORYBOOK_THEME ?? "auto",
  mode: import.meta.env?.STORYBOOK_MODE ?? "light",
};

/** What the toolbar says. The address has it on the first load, and the channel from then on. */
const toolbar: Record<string, string> = { ...initialGlobals };
for (const pair of new URLSearchParams(location.search).get("globals")?.split(";") ?? []) {
  const [name, value] = pair.split(":");
  if (name && value) toolbar[name] = value;
}
addons.ready().then((channel) => {
  channel.on("globalsUpdated", ({ globals }: { globals: Record<string, string> }) => {
    Object.assign(toolbar, globals);
  });
  // The sidebar and the bars around the page wear the page's theme.
  const tell = () => channel.emit(LOOK, readLook());
  watch(tell);
  if (root.dataset.theme) tell();
});

/** Puts a theme of the toolbar on the page. `yours` is the one made in the studio. */
export function applyTheme(theme: string) {
  previewTheme(null);
  root.dataset.theme = theme === "yours" ? "enqop" : theme;
  if (theme === "yours") previewTheme(readMade() ?? recipes.enqop);
}

/** Puts the toolbar's theme on the page. Pages without stories have no decorator to do it. */
export function applyToolbar() {
  applyTheme(toolbar.theme === "auto" ? "enqop" : (toolbar.theme ?? "enqop"));
  root.dataset.mode = toolbar.mode;
}

let version = 0;

/** Tells when the page looks different. A theme that is on its way to another one counts once. */
function watch(changed: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const settle = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      version++;
      changed();
    }, 260);
  };
  const observer = new MutationObserver(settle);
  observer.observe(root, attributes);
  const stop = onPreview(settle);
  return () => {
    clearTimeout(timer);
    observer.disconnect();
    stop();
  };
}

/** Changes whenever the page's theme or mode does, so values read from CSS are read again. */
export function useLook() {
  return React.useSyncExternalStore(watch, () => `${root.dataset.theme} ${root.dataset.mode} ${version}`);
}

/** What a CSS colour is on this page right now. */
export function readColor(value: string) {
  const probe = document.createElement("span");
  probe.style.color = value;
  document.body.append(probe);
  const color = parseColor(getComputedStyle(probe).color);
  probe.remove();
  return color ?? { l: 0, c: 0, h: 0, a: 1 };
}

/** The page's theme, as Storybook's own frame needs it. */
export function readLook(): Look {
  const style = getComputedStyle(root);
  // All colours at once: each time one is asked for, the browser has to work out the whole page.
  const names = {
    page: "background",
    card: "card",
    ink: "foreground",
    quiet: "muted-foreground",
    line: "border",
    edge: "input",
    muted: "muted",
    signal: "signal",
    hold: "hold",
    onHold: "hold-foreground",
  };
  const probes = document.createElement("div");
  for (const name of Object.values(names)) {
    const probe = document.createElement("span");
    probe.style.color = `var(--${name})`;
    probes.append(probe);
  }
  document.body.append(probes);
  const read = [...probes.children].map(
    (probe) => parseColor(getComputedStyle(probe).color) ?? { l: 0, c: 0, h: 0, a: 1 },
  );
  probes.remove();
  const [ground = { l: 0, c: 0, h: 0, a: 1 }] = read;
  const colors = Object.fromEntries(
    Object.keys(names).map((name, index) => [name, toHex(over(read[index] ?? ground, ground))]),
  ) as Record<keyof typeof names, string>;
  return {
    mode: root.dataset.mode === "light" ? "light" : "dark",
    ...colors,
    // Lights need a straight side to sit on. Without them the row can be a pill.
    holdRadius: `min(0.875rem, ${style.getPropertyValue("--hold-radius") || style.getPropertyValue("--control-radius")})`,
    fontBase: style.getPropertyValue("--font-body"),
    fontCode: style.getPropertyValue("--font-code"),
  };
}
