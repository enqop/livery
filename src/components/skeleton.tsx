import type * as React from "react";
import { cn } from "../lib/cn.js";

/**
 * A quiet placeholder in the shape of content that is still loading.
 *
 * **Use** the same sizes the content will have, so nothing jumps when it arrives. Put
 * `aria-busy="true"` on the region that is loading.
 *
 * **Avoid** it for waits under half a second; show nothing instead.
 */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn("skeleton h-4 w-full rounded-sm bg-foreground/10", className)}
      {...props}
    />
  );
}
