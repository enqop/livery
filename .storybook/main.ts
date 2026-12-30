import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";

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
  staticDirs: ["./public", { from: "../docs", to: "/md" }, { from: "../src/styles/fonts", to: "/fonts" }],
  viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        "@enqop/livery/theme": new URL("../src/theme/index.ts", import.meta.url).pathname,
        "@enqop/livery/studio": new URL("../src/studio/index.ts", import.meta.url).pathname,
        "@enqop/livery": new URL("../src/index.ts", import.meta.url).pathname,
      },
    };
    return config;
  },
} satisfies StorybookConfig;
