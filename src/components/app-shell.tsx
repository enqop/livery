"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";
import { useLink } from "./provider.js";
import { Sheet, SheetContent, SheetTrigger } from "./sheet.js";
import { isCurrent, type NavLink } from "./site-header.js";
import { Tooltip as Tip } from "./tooltip.js";

export interface NavGroup {
  /** A title above the links. Leave it out for the first group. */
  label?: string;
  items: NavLink[];
}

export interface AppShellProps {
  /** The product's name or logo. It links to `homeHref`. */
  brand: React.ReactNode;
  /** Lets people fold the sidebar to a rail of icons. Give every link an icon. */
  foldable?: boolean;
  defaultFolded?: boolean;
  /** Called when it is folded or unfolded, to remember it. */
  onFoldedChange?: (folded: boolean) => void;
  /** @default "/" */
  homeHref?: string;
  nav: NavGroup[];
  /** The address of the current page, such as `usePathname()`. Marks its link. */
  currentPath?: string;
  /** Right under the brand: a search button, a project switcher. On a rail it is hidden, unless you pass
   * a function that returns a small version. */
  sidebarTop?: React.ReactNode | ((folded: boolean) => React.ReactNode);
  /** At the bottom of the sidebar: the signed-in person, `ColorModeButton`. On a rail it is hidden,
   * unless you pass a function that returns a small version. */
  sidebarFooter?: React.ReactNode | ((folded: boolean) => React.ReactNode);
  /** The page. Start it with a `PageHeader`. */
  children: React.ReactNode;
  className?: string;
}

function Navigation({
  nav,
  currentPath,
  onNavigate,
  folded,
}: Pick<AppShellProps, "nav" | "currentPath"> & { onNavigate?: () => void; folded?: boolean }) {
  const Link = useLink();
  return (
    <nav aria-label="Main" className="hold-list flex flex-col gap-5 [--hold-fit:var(--radius-item)]">
      {nav.map((group, index) => (
        <div key={group.label ?? index}>
          {group.label && (
            <p
              className={cn("type-caption mb-1.5 truncate px-2.5 text-muted-foreground", folded && "sr-only")}
            >
              {group.label}
            </p>
          )}
          {folded && index > 0 && (
            <div aria-hidden="true" className="mx-2.5 mb-3 border-separator border-t" />
          )}
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const link = (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isCurrent(item.href, currentPath) ? "page" : undefined}
                  className="group/nav relative flex min-h-8.5 items-center gap-2.5 whitespace-nowrap rounded-item px-2.5 py-1 text-ui text-muted-foreground leading-snug no-underline transition-colors duration-(--duration-fast) hover:bg-accent hover:text-foreground aria-[current]:hold aria-[current]:font-medium aria-[current]:hover:bg-transparent aria-[current]:hover:text-(--hold-foreground) pointer-coarse:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0"
                >
                  {item.icon}
                  <span className={folded ? "sr-only" : "min-w-0 flex-1 truncate"}>{item.label}</span>
                  {item.badge !== undefined &&
                    (folded ? (
                      <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-current">
                        <span className="sr-only">{item.badge}</span>
                      </span>
                    ) : (
                      <span className="type-caption text-muted-foreground group-aria-[current]/nav:text-inherit">
                        {item.badge}
                      </span>
                    ))}
                </Link>
              );
              return (
                <li key={item.href}>
                  {folded ? (
                    <Tip label={item.label} side="right">
                      {link}
                    </Tip>
                  ) : (
                    link
                  )}
                </li>
              );
            })}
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
  foldable,
  defaultFolded = false,
  onFoldedChange,
  children,
  className,
}: AppShellProps) {
  const Link = useLink();
  const [folded, setFolded] = React.useState(defaultFolded && foldable);
  const part = (node: AppShellProps["sidebarTop"], small = false) =>
    typeof node === "function" ? node(small) : small ? null : node;
  const [top, bottom] = [part(sidebarTop, folded), part(sidebarFooter, folded)];
  const [open, setOpen] = React.useState(false);
  const name = (
    <Link href={homeHref} className="type-subheading rounded-sm text-inherit no-underline">
      {brand}
    </Link>
  );
  return (
    <Tooltip.Provider>
      <div
        className={cn(
          "min-h-dvh transition-[grid-template-columns] duration-(--duration-slow) ease-(--ease-move) lg:grid",
          folded ? "lg:grid-cols-[3.75rem_minmax(0,1fr)]" : "lg:grid-cols-[15.5rem_minmax(0,1fr)]",
          className,
        )}
      >
        <a
          href="#content"
          className="type-label fixed start-3 top-3 z-60 -translate-y-20 rounded-control bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0"
        >
          Skip to content
        </a>

        <aside className="sticky top-0 hidden h-dvh flex-col border-separator border-e bg-background lg:flex">
          <div
            className={cn(
              "flex h-15 shrink-0 items-center overflow-clip whitespace-nowrap",
              folded ? "justify-center" : "justify-between ps-5.5 pe-3",
            )}
          >
            {!folded && name}
            {foldable && (
              <IconButton
                label={folded ? "Unfold the sidebar" : "Fold the sidebar"}
                icon={folded ? <PanelLeftOpen /> : <PanelLeftClose />}
                size="sm"
                aria-expanded={!folded}
                onClick={() => {
                  setFolded(!folded);
                  onFoldedChange?.(!folded);
                }}
              />
            )}
          </div>
          {top && <div className="overflow-clip px-3 pb-3">{top}</div>}
          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-clip px-3 py-2">
            <Navigation nav={nav} currentPath={currentPath} folded={folded} />
          </div>
          {bottom && <div className="overflow-clip border-separator border-t px-3 py-3">{bottom}</div>}
        </aside>

        <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-separator border-b bg-background px-4 lg:hidden">
          <Sheet side="left" open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<IconButton label="Menu" icon={<Menu />} tooltip={false} className="-ms-2" />}
            />
            <SheetContent
              title={brand}
              footer={sidebarFooter && <div className="w-full">{part(sidebarFooter)}</div>}
            >
              <div className="-mx-2 flex flex-col gap-4">
                {part(sidebarTop)}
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
