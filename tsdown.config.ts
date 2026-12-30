import { defineConfig } from "tsdown";

/** One file per component, so an app only ships what it uses and "use client" stays where it belongs. */
export default defineConfig({
  entry: ["src/index.ts", "src/theme/index.ts", "src/cli/index.ts"],
  unbundle: true,
  format: "esm",
  platform: "neutral",
  external: [/^node:/],
  target: "es2023",
  dts: true,
  fixedExtension: false,
  inputOptions: {
    // "use client" is kept in every file; the warning says it might not be.
    onLog: (level, log, report) => log.code !== "MODULE_LEVEL_DIRECTIVE" && report(level, log),
  },
  copy: [{ from: "src/styles", to: "dist" }],
});
