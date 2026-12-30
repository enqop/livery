"use client";

import type * as React from "react";
import { cn } from "../lib/cn.js";
import { useLink } from "./provider.js";
import { isCurrent } from "./site-header.js";
import { Tooltip } from "./tooltip.js";

export interface DockItem {
  /** Read out, and shown as a tooltip. */
  label: string;
  href: string;
  /** A Lucide icon element. */
  icon: React.ReactNode;
}

export interface DockProps {
  /** Three to six places. */
  items: readonly DockItem[];
  /** The address of the current page, such as `usePathname()`. */
  currentPath?: string;
  /** Called on every press. Call `event.preventDefault()` to go there yourself. */
  onNavigate?: (href: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
  /** @default "Main" */
  label?: string;
  className?: string;
}

/**
 * The main places of an app as icons on a floating bar. The current one is held, and the hold
 * slides to the next.
 *
 * **Use** for three to six places everybody knows by their icon, at the bottom of a phone or on
 * top of a canvas.
 *
 * **Avoid** it for more places, or for ones that need a word: use `AppShell`.
 */
export function Dock({ items, currentPath, onNavigate, label = "Main", className }: DockProps) {
  const Link = useLink();
  return (
    <nav
      aria-label={label}
      className={cn(
        "surface hold-list inline-flex w-fit items-center gap-1 rounded-control p-1.5 [--hold-fit:max(0px,calc(var(--control-radius)-0.375rem))]",
        className,
      )}
    >
      {items.map(({ label: name, href, icon }) => (
        <Tooltip key={href} label={name}>
          <Link
            href={href}
            aria-label={name}
            aria-current={isCurrent(href, currentPath) ? "page" : undefined}
            onClick={(event: React.MouseEvent<HTMLAnchorElement>) => onNavigate?.(href, event)}
            className="pressable flex size-[calc(var(--control-height)*1.12)] items-center justify-center rounded-(--hold-fit) text-muted-foreground hover:text-foreground aria-[current]:hold aria-[current]:hover:text-(--hold-foreground) pointer-coarse:size-11 [&_svg]:size-[1.3em] [&_svg]:shrink-0"
          >
            {icon}
          </Link>
        </Tooltip>
      ))}
    </nav>
  );
}
