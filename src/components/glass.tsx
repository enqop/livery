import type * as React from "react";
import { cn } from "../lib/cn.js";

export interface GlassProps extends React.ComponentProps<"div"> {
  /** `clear` only catches light, `frosted` blurs, `reeded` has upright ribs. @default "frosted" */
  kind?: "clear" | "frosted" | "reeded";
  /**
   * The side where the glass turns dark. Words go there, because they can be read on any picture.
   * @default "all"
   */
  ink?: "start" | "bottom" | "all" | "none";
}

/**
 * A pane of glass over a picture. One side of it is dark, so that words on it can always be read.
 * Everything inside uses the dark colours of the theme.
 *
 * **Use** over one large picture: a cover, a map, a player.
 *
 * **Avoid** it over plain colour, where there is nothing to see through, and for whole pages of
 * text: use `Card`.
 */
export function Glass({ kind = "frosted", ink = "all", className, children, ...props }: GlassProps) {
  return (
    <div data-mode="dark" data-kind={kind} data-ink={ink} className={cn("glass", className)} {...props}>
      {children}
    </div>
  );
}
