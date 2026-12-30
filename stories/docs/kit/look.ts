import { parseColor, toHex } from "@enqop/ui/theme";
import * as React from "react";
import { addons } from "storybook/preview-api";
import { LOOK, type Look } from "./frame";

const root = document.documentElement;
const attributes = { attributes: true, attributeFilter: ["data-theme", "data-mode"] };

/** What the toolbar starts with: each example in its own theme, in dark. */
export const initialGlobals = {
  theme: import.meta.env?.STORYBOOK_THEME ?? "auto",
  mode: import.meta.env?.STORYBOOK_MODE ?? "dark",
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
  new MutationObserver(tell).observe(root, attributes);
  if (root.dataset.theme) tell();
});

/** Puts the toolbar's theme on the page. Pages without stories have no decorator to do it. */
export function applyToolbar() {
  root.dataset.theme = toolbar.theme === "auto" ? "enqop" : toolbar.theme;
  root.dataset.mode = toolbar.mode;
}

/** Changes whenever the page's theme or mode does, so values read from CSS are read again. */
export function useLook() {
  return React.useSyncExternalStore(
    (changed) => {
      const observer = new MutationObserver(changed);
      observer.observe(root, attributes);
      return () => observer.disconnect();
    },
    () => `${root.dataset.theme} ${root.dataset.mode}`,
  );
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

export const readHex = (value: string) => toHex(readColor(value));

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
    onSignal: readHex("var(--signal-foreground)"),
    fontBase: style.getPropertyValue("--font-body"),
    fontCode: style.getPropertyValue("--font-code"),
  };
}
