import type * as React from "react";
import { cn } from "../lib/cn.js";

/**
 * A surface for one subject: its title, its content and what can be done with it.
 *
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Error budget</CardTitle>
 *     <CardDescription>Resets in 12 days</CardDescription>
 *     <CardAction><Button size="sm" variant="outline">Edit</Button></CardAction>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter>…</CardFooter>
 * </Card>
 * ```
 *
 * **Use** when several subjects share a page and each needs its own edges.
 *
 * **Avoid** a card inside a card, and a card around the only content on a page. Space and a
 * heading group things too.
 */
export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn("surface relative flex flex-col overflow-clip", className)}
      {...props}
    />
  );
}

/** Holds the title, the description and an optional `CardAction` at the end. */
export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "card-header grid grid-cols-[1fr_auto] items-center gap-x-4 px-5 pt-[calc(var(--card-header-pad)+max(0px,1.25rem-var(--card-header-pad)*2))] pb-(--card-header-pad)",
        className,
      )}
      {...props}
    />
  );
}

export interface CardTitleProps extends React.ComponentProps<"h3"> {
  /** The heading level that fits the page. @default "h3" */
  as?: "h2" | "h3" | "h4" | "div";
}

/** The card's heading. */
export function CardTitle({ as: Heading = "h3", className, ...props }: CardTitleProps) {
  return <Heading className={cn("type-subheading col-start-1", className)} {...props} />;
}

/** One line under the title. */
export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn(
        "type-small col-start-1 text-[color-mix(in_oklab,currentColor_74%,transparent)]",
        className,
      )}
      {...props}
    />
  );
}

/** A control at the end of the header. */
export function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "col-start-2 row-start-1 flex items-center gap-2 [:has(>[data-slot=card-description])>&]:row-span-2",
        className,
      )}
      {...props}
    />
  );
}

/** The body of the card. */
export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("px-5 pt-4 pb-5 first:pt-5", className)} {...props} />;
}

/** Actions or a summary, separated from the body by a line. */
export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-auto flex items-center gap-3 border-separator border-t px-5 py-3.5", className)}
      {...props}
    />
  );
}
