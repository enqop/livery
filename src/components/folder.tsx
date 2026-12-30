"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";
import { useLink } from "./provider.js";

export interface FolderItem {
  /** Written on the paper, and read out. */
  label: string;
  /** A picture, a drawing, a small preview. It fills the paper. */
  media?: React.ReactNode;
  /** Makes the paper a link. */
  href?: string;
}

export interface FolderProps {
  name: string;
  /** A few words under the name. @default the number of items */
  note?: React.ReactNode;
  /** The papers, newest first. The first four are shown. */
  items: readonly FolderItem[];
  /** One `IconButton` at the end of the front: add, lock, share. */
  action?: React.ReactNode;
  /** Whether the papers are out, when you control it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Sets the size: `w-72`. @default "w-60" */
  className?: string;
}

/**
 * A folder with its papers looking out. They fan out under a pointer, on focus, and when it is
 * pressed.
 *
 * **Use** for a few collections people know by what is inside: projects, albums, saved work.
 *
 * **Avoid** it for more than about eight, or when people look for a name: use `Table` or a list.
 */
export function Folder({
  name,
  note,
  items,
  action,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
}: FolderProps) {
  const Link = useLink();
  const [own, setOwn] = React.useState(defaultOpen);
  const out = open ?? own;
  const papers = items.slice(0, 4);
  return (
    <div className={cn("folder w-60 shrink-0", className)} data-open={out ? "" : undefined}>
      <div aria-hidden="true" className="folder-back" />
      <ul aria-label={`In ${name}`} className="contents">
        {papers.map((item, index) => {
          const paper = (
            <>
              {item.media}
              <span className="type-caption absolute inset-x-0 top-0 truncate bg-card/90 px-2.5 py-1 text-card-foreground">
                {item.label}
              </span>
            </>
          );
          return (
            <li
              key={item.label}
              className="folder-paper"
              style={
                {
                  "--side": index - (papers.length - 1) / 2,
                  "--deep": index,
                  zIndex: papers.length - index,
                } as React.CSSProperties
              }
            >
              {item.href ? (
                <Link href={item.href} className="block size-full rounded-[inherit] text-inherit">
                  {paper}
                </Link>
              ) : (
                paper
              )}
            </li>
          );
        })}
      </ul>
      <div className="folder-front">
        <button
          type="button"
          aria-expanded={out}
          onClick={() => {
            setOwn(!out);
            onOpenChange?.(!out);
          }}
          className="folder-press min-w-0 flex-1 cursor-pointer text-start"
        >
          <span className="type-subheading block truncate">{name}</span>
          <span className="type-caption block truncate text-muted-foreground">
            {note ?? `${items.length} ${items.length === 1 ? "item" : "items"}`}
          </span>
        </button>
        {action && <div className="relative z-1 shrink-0">{action}</div>}
      </div>
    </div>
  );
}
