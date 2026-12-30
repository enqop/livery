import type * as React from "react";
import { cn } from "../lib/cn.js";
import { Breadcrumb, type BreadcrumbProps } from "./breadcrumb.js";

export interface PageHeaderProps extends Omit<React.ComponentProps<"header">, "title"> {
  /** The page's `<h1>`. */
  title: React.ReactNode;
  /** One sentence about what this page is for. Leave it out when the title says it. */
  description?: React.ReactNode;
  breadcrumb?: BreadcrumbProps["items"];
  /** A `Badge` or two beside the title. */
  status?: React.ReactNode;
  /** The page's actions, the main one last. */
  actions?: React.ReactNode;
}

/**
 * The start of a page inside an app: its name, its state and its actions.
 *
 * **Use** once at the top of every page inside `AppShell`.
 */
export function PageHeader({
  title,
  description,
  breadcrumb,
  status,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header className={cn("mb-8", className)} {...props}>
      {breadcrumb && <Breadcrumb items={breadcrumb} className="mb-3" />}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
            <h1 className="type-title">{title}</h1>
            {status}
          </div>
          {description && <p className="measure mt-2 text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </header>
  );
}
