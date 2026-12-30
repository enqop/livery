import { parseColor, toHex } from "@enqop/ui/theme";
import * as React from "react";
import { addons } from "storybook/preview-api";

const root = document.documentElement;

/** What the toolbar starts with: each example in its own theme, light or dark like the device. */
export const initialGlobals = {
  theme: import.meta.env?.STORYBOOK_THEME ?? "auto",
  mode:
    import.meta.env?.STORYBOOK_MODE ??
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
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
      observer.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-mode"] });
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
