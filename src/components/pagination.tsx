"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";

export interface PaginationProps {
  /** Counted from 1. */
  page: number;
  pageSize: number;
  /** How many records there are in all. */
  total: number;
  onPageChange: (page: number) => void;
  /** What is being counted, in the plural: "deploys". */
  noun?: string;
  className?: string;
}

/**
 * Moves through a long list one page at a time, and says how long it is.
 *
 * **Use** under a `Table`. Keep the page in the address, so it can be shared.
 */
export function Pagination({ page, pageSize, total, onPageChange, noun = "", className }: PaginationProps) {
  const last = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const number = new Intl.NumberFormat();
  return (
    <nav aria-label="Pages" className={cn("flex items-center justify-between gap-4", className)}>
      <p aria-live="polite" className="type-small text-muted-foreground tabular-nums">
        {number.format(from)} to {number.format(Math.min(page * pageSize, total))} of {number.format(total)}{" "}
        {noun}
      </p>
      <div className="flex gap-1">
        <IconButton
          size="sm"
          label="Previous page"
          icon={<ChevronLeft />}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        />
        <IconButton
          size="sm"
          label="Next page"
          icon={<ChevronRight />}
          disabled={page >= last}
          onClick={() => onPageChange(page + 1)}
        />
      </div>
    </nav>
  );
}
