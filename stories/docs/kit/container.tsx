import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import * as React from "react";
import { create } from "storybook/theming/create";
import { applyToolbar, readHex, useLook } from "./look";

/** Storybook's own blocks can't read CSS variables, so they get a theme made from them. */
function storybookTheme(mode: "light" | "dark") {
  return create({
    base: mode,
    fontBase: "var(--font-body)",
    fontCode: "var(--font-code)",
    colorPrimary: readHex("var(--primary)"),
    colorSecondary: readHex("var(--link)"),
    appBg: readHex("var(--background)"),
    appContentBg: readHex("var(--background)"),
    appPreviewBg: readHex("var(--background)"),
    appBorderColor: readHex("var(--border)"),
    appBorderRadius: 0,
    textColor: readHex("var(--foreground)"),
    textMutedColor: readHex("var(--muted-foreground)"),
    barBg: readHex("var(--card)"),
    barTextColor: readHex("var(--muted-foreground)"),
    barSelectedColor: readHex("var(--foreground)"),
    barHoverColor: readHex("var(--foreground)"),
    buttonBg: readHex("var(--card)"),
    buttonBorder: readHex("var(--input)"),
    booleanBg: readHex("var(--muted)"),
    booleanSelectedBg: readHex("var(--card)"),
    inputBg: readHex("var(--field)"),
    inputBorder: readHex("var(--input)"),
    inputTextColor: readHex("var(--foreground)"),
    inputBorderRadius: 6,
  });
}

export function Container({ children, ...props }: React.PropsWithChildren<DocsContainerProps>) {
  React.useInsertionEffect(applyToolbar);
  React.useEffect(() => {
    const { channel } = props.context;
    // The toolbar's own listener is older than this one, so it has the new values by now.
    channel.on("globalsUpdated", applyToolbar);
    return () => channel.off("globalsUpdated", applyToolbar);
  }, [props.context]);

  const look = useLook();
  const theme = React.useMemo(() => storybookTheme(look.endsWith("dark") ? "dark" : "light"), [look]);
  return (
    <DocsContainer {...props} theme={theme}>
      {children}
    </DocsContainer>
  );
}
