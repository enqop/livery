import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

/** Every story is a test: it renders, its play function passes and axe finds nothing. */
const themes = (process.env.THEMES ?? "enqop,onyx,dusk,enamel,relay,folio").split(",");
const modes = (process.env.MODES ?? "light,dark").split(",");
const executablePath = process.env.CHROMIUM_PATH;

export default defineConfig({
  test: {
    projects: themes.flatMap((theme) =>
      modes.map((mode) => ({
        plugins: [storybookTest({ configDir: ".storybook" })],
        test: {
          name: `${theme} ${mode}`,
          env: { STORYBOOK_THEME: theme, STORYBOOK_MODE: mode },
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            provider: playwright(executablePath ? { launchOptions: { executablePath } } : {}),
            instances: [{ browser: "chromium" as const }],
          },
        },
      })),
    ),
  },
});
