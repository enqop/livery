"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { Menu } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";
import { useLink } from "./provider.js";
import { Sheet, SheetContent, SheetTrigger } from "./sheet.js";
import { isCurrent, type NavLink } from "./site-header.js";

export interface NavGroup {
  /** A title above the links. Leave it out for the first group. */
  label?: string;
  items: NavLink[];
}

export interface AppShellProps {
  /** The product's name or logo. It links to `homeHref`. */
  brand: React.ReactNode;
  /** @default "/" */
  homeHref?: string;
  nav: NavGroup[];
  /** The address of the current page, such as `usePathname()`. Marks its link. */
  currentPath?: string;
  /** Right under the brand: a search button, a project switcher. */
  sidebarTop?: React.ReactNode;
  /** At the bottom of the sidebar: the signed-in person, `ColorModeButton`. */
  sidebarFooter?: React.ReactNode;
  /** The page. Start it with a `PageHeader`. */
  children: React.ReactNode;
  className?: string;
}

function Navigation({
  nav,
  currentPath,
  onNavigate,
}: Pick<AppShellProps, "nav" | "currentPath"> & { onNavigate?: () => void }) {
  const Link = useLink();
  return (
    <nav aria-label="Main" className="hold-list flex flex-col gap-5 [--hold-fit:var(--radius-item)]">
      {nav.map((group, index) => (
        <div key={group.label ?? index}>
          {group.label && <p className="type-caption mb-1.5 px-2.5 text-muted-foreground">{group.label}</p>}
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isCurrent(item.href, currentPath) ? "page" : undefined}
                  className="group/nav flex min-h-8.5 items-center gap-2.5 rounded-item px-2.5 py-1 text-ui text-muted-foreground leading-snug no-underline transition-colors duration-(--duration-fast) hover:bg-accent hover:text-foreground aria-[current]:hold aria-[current]:font-medium aria-[current]:hover:bg-transparent aria-[current]:hover:text-(--hold-foreground) pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0"
                >
                  {item.icon}
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="type-caption text-muted-foreground group-aria-[current]/nav:text-inherit">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/**
 * The frame of a tool: navigation at the side, work in the middle. On a phone the navigation
 * moves into a sheet.
 *
 * ```tsx
 * <AppShell
 *   brand="Atlas"
 *   currentPath={pathname}
 *   nav={[{ items: [{ label: "Overview", href: "/", icon: <House /> }] }]}
 * >
 *   <PageHeader title="Overview" />
 *   …
 * </AppShell>
 * ```
 *
 * **Use** for apps with more than about five sections, used for longer than a moment.
 *
 * **Avoid** it for websites: use `SiteHeader`.
 */
export function AppShell({
  brand,
  homeHref = "/",
  nav,
  currentPath,
  sidebarTop,
  sidebarFooter,
  children,
  className,
}: AppShellProps) {
  const Link = useLink();
  const [open, setOpen] = React.useState(false);
  const name = (
    <Link href={homeHref} className="type-subheading rounded-sm text-inherit no-underline">
      {brand}
    </Link>
  );
  return (
    <Tooltip.Provider>
      <div className={cn("min-h-dvh lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]", className)}>
        <a
          href="#content"
          className="type-label fixed start-3 top-3 z-60 -translate-y-20 rounded-control bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0"
        >
          Skip to content
        </a>

        <aside className="sticky top-0 hidden h-dvh flex-col border-separator border-e bg-background lg:flex">
          <div className="flex h-15 shrink-0 items-center px-5.5">{name}</div>
          {sidebarTop && <div className="px-3 pb-3">{sidebarTop}</div>}
          <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
            <Navigation nav={nav} currentPath={currentPath} />
          </div>
          {sidebarFooter && <div className="border-separator border-t px-3 py-3">{sidebarFooter}</div>}
        </aside>

        <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-separator border-b bg-background px-4 lg:hidden">
          <Sheet side="left" open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<IconButton label="Menu" icon={<Menu />} tooltip={false} className="-ms-2" />}
            />
            <SheetContent
              title={brand}
              footer={sidebarFooter && <div className="w-full">{sidebarFooter}</div>}
            >
              <div className="-mx-2 flex flex-col gap-4">
                {sidebarTop}
                <Navigation nav={nav} currentPath={currentPath} onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
          {name}
        </header>

        <main
          id="content"
          tabIndex={-1}
          className="min-w-0 px-4 py-6 shadow-none! outline-none sm:px-8 sm:py-8"
        >
          <div className="mx-auto w-full max-w-300">{children}</div>
        </main>
      </div>
    </Tooltip.Provider>
  );
}
