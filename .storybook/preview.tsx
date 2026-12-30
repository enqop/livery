import type { Preview } from "@storybook/react-vite";
import * as React from "react";
import type { ArgTypesEnhancer } from "storybook/internal/types";
import { Container } from "../stories/docs/kit/container";
import { applyTheme, initialGlobals } from "../stories/docs/kit/look";
import { Page } from "../stories/docs/kit/page";
import "./preview.css";

/** `auto` shows each example in the theme it was designed in, and everything else in Enqop. */
export const themes = {
  auto: "As designed",
  enqop: "Enqop",
  onyx: "Onyx",
  dusk: "Dusk",
  enamel: "Enamel",
  relay: "Relay",
  folio: "Folio",
  yours: "Yours, from the studio",
};

/** Functions, elements and class names are explained in the table, but can't be set there. */
const readable: ArgTypesEnhancer = ({ argTypes }) =>
  Object.fromEntries(
    Object.entries(argTypes).map(([name, type]) => [
      name,
      /^on[A-Z]|className$/i.test(name) ? { ...type, control: false } : type,
    ]),
  );

const preview: Preview = {
  argTypesEnhancers: [readable],
  tags: ["autodocs"],
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: Object.entries(themes).map(([value, title]) => ({ value, title })),
      },
    },
    mode: {
      description: "Light or dark",
      toolbar: {
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
      },
    },
  },
  initialGlobals,
  decorators: [
    (Story, { globals, parameters }) => {
      const theme = globals.theme === "auto" ? (parameters.theme ?? "enqop") : globals.theme;
      React.useInsertionEffect(() => {
        if (parameters.keepTheme) return;
        applyTheme(theme);
        document.documentElement.dataset.mode = globals.mode;
      }, [theme, globals.mode, parameters.keepTheme]);
      return <Story />;
    },
  ],
  parameters: {
    layout: "centered",
    controls: {
      expanded: true,
      sort: "requiredFirst",
      // From Base UI and React. They work, but nobody comes here to read about them.
      exclude: /^(?:render|style|nativeButton|focusableWhenDisabled|ref|key|dangerouslySetInnerHTML)$/,
    },
    docs: { container: Container, page: Page },
    a11y: { test: "error" },
  },
};

export default preview;
