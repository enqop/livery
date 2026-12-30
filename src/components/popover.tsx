"use client";

import { Popover as Base } from "@base-ui/react/popover";
import type * as React from "react";
import { cn } from "../lib/cn.js";
import { usePortalContainer } from "../lib/portal.js";
import { popupBox } from "../lib/styles.js";

export interface PopoverProps extends Base.Root.Props {
  /** Whether it is open, when you control it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * A small panel tied to the control that opened it.
 *
 * ```tsx
 * <Popover>
 *   <PopoverTrigger render={<Button variant="outline">Share</Button>} />
 *   <PopoverContent title="Share this page">…</PopoverContent>
 * </Popover>
 * ```
 *
 * **Use** for a few controls or a short explanation that people open on purpose.
 *
 * **Avoid** it for a list of actions: use `DropdownMenu`. To explain one word use `Term`.
 */
export function Popover(props: PopoverProps) {
  return <Base.Root {...props} />;
}

/** Opens the popover. Pass the button as `render`. */
export function PopoverTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger {...props} />;
}

/** Closes the popover. Pass the button as `render`. */
export function PopoverClose(props: Base.Close.Props) {
  return <Base.Close {...props} />;
}

export interface PopoverContentProps extends Omit<Base.Popup.Props, "className" | "title"> {
  /** A heading. Without one, give the panel an `aria-label`. */
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** @default "bottom" */
  side?: "top" | "right" | "bottom" | "left";
  /** @default "center" */
  align?: "start" | "center" | "end";
  className?: string;
}

/** The panel. */
export function PopoverContent({
  title,
  description,
  side = "bottom",
  align = "center",
  className,
  children,
  ...props
}: PopoverContentProps) {
  const container = usePortalContainer();
  return (
    <Base.Portal container={container}>
      <Base.Positioner side={side} align={align} sideOffset={8} collisionPadding={12} className="z-60">
        <Base.Popup className={cn(popupBox, "w-80 max-w-(--available-width) p-4.5", className)} {...props}>
          {title && <Base.Title className="type-subheading">{title}</Base.Title>}
          {description && (
            <Base.Description className="type-small mt-1 text-muted-foreground">
              {description}
            </Base.Description>
          )}
          {children && <div className={cn(title && "mt-3.5")}>{children}</div>}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}
