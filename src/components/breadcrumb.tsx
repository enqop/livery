"use client";

import { ChevronRight } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn.js";
import { useLink } from "./provider.js";

export interface BreadcrumbProps extends Omit<React.ComponentProps<"nav">, "children"> {
  /** From the top down. The last one is the current page and needs no `href`. */
  items: { label: string; href?: string }[];
}

/**
 * Where this page sits, with a way back to each level above it.
 *
 * **Use** from the third level down. `PageHeader` has a place for it.
 */
export function Breadcrumb({ items, className, ...props }: BreadcrumbProps) {
  const Link = useLink();
  return (
    <nav aria-label="Breadcrumb" className={className} {...props}>
      <ol className="type-small flex flex-wrap items-center gap-x-1.5 gap-y-1 text-muted-foreground">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <li>
                {item.href && !current ? (
                  <Link
                    href={item.href}
                    className="rounded-sm text-inherit underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={current ? "page" : undefined}
                    className={cn(current && "text-foreground")}
                  >
                    {item.label}
                  </span>
                )}
              </li>
              {!current && (
                <li aria-hidden>
                  <ChevronRight className="size-3.5 opacity-60" />
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
