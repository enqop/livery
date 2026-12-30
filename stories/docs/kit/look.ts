import { onPreview, previewTheme, readMade } from "@enqop/ui/studio";
import { parseColor, recipes, toHex } from "@enqop/ui/theme";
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
    }, 90);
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

export const readHex = (value: string) => toHex(over(readColor(value), readColor("var(--background)")));

/** The page's theme, as Storybook's own frame needs it. */
export function readLook(): Look {
  const style = getComputedStyle(root);
  return {
    mode: root.dataset.mode === "light" ? "light" : "dark",
    page: readHex("var(--background)"),
    card: readHex("var(--card)"),
    ink: readHex("var(--foreground)"),
    quiet: readHex("var(--muted-foreground)"),
    line: readHex("var(--border)"),
    edge: readHex("var(--input)"),
    muted: readHex("var(--muted)"),
    signal: readHex("var(--signal)"),
    hold: readHex("var(--hold)"),
    onHold: readHex("var(--hold-foreground)"),
    stem: readHex("var(--hold-stem)"),
    stemWidth: style.getPropertyValue("--hold-stem-width"),
    stemHeight: style.getPropertyValue("--hold-stem-height"),
    // Lights need a straight side to sit on. Without them the row can be a pill.
    holdRadius: `min(${Number.parseFloat(style.getPropertyValue("--hold-stem-width")) > 0 ? "0.4375rem" : "0.875rem"}, ${style.getPropertyValue("--hold-radius") || style.getPropertyValue("--control-radius")})`,
    fontBase: style.getPropertyValue("--font-body"),
    fontCode: style.getPropertyValue("--font-code"),
  };
}
