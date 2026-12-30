"use client";

import { Separator as Base } from "@base-ui/react/separator";
import { cn } from "../lib/cn.js";

export interface SeparatorProps extends Omit<Base.Props, "className"> {
  /** @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/**
 * A thin line between two groups.
 *
 * **Use** when space alone doesn't separate them. Try space first.
 */
export function Separator({ orientation = "horizontal", className, ...props }: SeparatorProps) {
  return (
    <Base
      orientation={orientation}
      className={cn(
        "shrink-0 bg-separator",
        orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
        className,
      )}
      {...props}
    />
  );
}
