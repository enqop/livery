import { create } from "storybook/theming/create";

/** The parts of a theme that Storybook's own frame uses. Colours are hex: Storybook can't read CSS variables. */
export interface Look {
  mode: "light" | "dark";
  page: string;
  card: string;
  ink: string;
  quiet: string;
  line: string;
  edge: string;
  muted: string;
  signal: string;
  /** The hold, for the page that is open. */
  hold: string;
  onHold: string;
  stem: string;
  stemWidth: string;
  stemHeight: string;
  holdRadius: string;
  fontBase: string;
  fontCode: string;
}

/** The page tells the frame around it what it looks like now. */
export const LOOK = "enqop-ui/look";

/** A Storybook theme made from one of ours. */
export function frame(look: Look, more: Partial<Parameters<typeof create>[0]> = {}) {
  return create({
    base: look.mode,
    fontBase: look.fontBase,
    fontCode: look.fontCode,
    colorPrimary: look.ink,
    colorSecondary: look.ink,
    appBg: look.page,
    appContentBg: look.card,
    appPreviewBg: look.page,
    appBorderColor: look.line,
    appBorderRadius: 10,
    textColor: look.ink,
    textInverseColor: look.page,
    textMutedColor: look.quiet,
    barBg: look.card,
    barTextColor: look.quiet,
    barHoverColor: look.ink,
    barSelectedColor: look.ink,
    buttonBg: look.card,
    buttonBorder: look.edge,
    booleanBg: look.muted,
    booleanSelectedBg: look.card,
    inputBg: look.card,
    inputBorder: look.edge,
    inputTextColor: look.ink,
    inputBorderRadius: 8,
    ...more,
  });
}
