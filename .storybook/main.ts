import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

/** The typefaces that the sidebar can wear. `manager-head.html` names their files. */
const typefaces = [
  "mona-sans",
  "instrument-sans",
  "figtree",
  "atkinson-hyperlegible-next",
  "special-gothic",
  "funnel-sans",
  "commit-mono",
];

export default {
  framework: "@storybook/react-vite",
  stories: ["../stories/docs/*.mdx", "../stories/**/*.stories.tsx"],
  storySorts: [
    {
      order: [
        "Start",
        ["Welcome", "Install", "Principles", "Patterns", "Theming", "Theme studio", "Motion", "For agents"],
        "Foundations",
        ["The hold", "Colour", "Type", "Shape and motion", "Tokens"],
        "Examples",
        ["Portfolio", "Lesson", "Control room", "Operations", "Billing"],
        "Actions",
        "Forms",
        "Overlays",
        "Navigation",
        "Display",
        "Feedback",
        "Brand",
      ],
    },
  ],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@storybook/addon-mcp",
  ],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false, backgrounds: false },
  staticDirs: [
    "./public",
    { from: "../docs", to: "/md" },
    ...typefaces.map((name) => ({
      from: `../node_modules/@fontsource-variable/${name}/files`,
      to: `/fonts/${name}`,
    })),
  ],
  viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        "@/components": new URL("../src", import.meta.url).pathname,
      },
    };
    return config;
  },
} satisfies StorybookConfig;
