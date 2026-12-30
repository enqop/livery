"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import type * as React from "react";
import { cn } from "../lib/cn.js";

const track =
  "relative h-2.5 overflow-hidden border-foreground border-x-[length:var(--hold-stem-width)] bg-muted";
const fill = "h-full transition-[width] duration-(--duration-slow) ease-(--ease-move)";

export interface MeterProps {
  /** What is measured. */
  label: React.ReactNode;
  value: number;
  /** @default 0 */
  min?: number;
  /** @default 100 */
  max?: number;
  /** The value from which it is a problem. Drawn as a mark; past it the bar turns red. */
  limit?: number;
  /** Whether trouble is `above` or `below` the limit. @default "above" */
  danger?: "above" | "below";
  /** How the number is written: `(value) => \`${value} of 200\``. The default is a percentage. */
  format?: (value: number) => string;
  /** Hides the label and the number, but not from screen readers. */
  hideLabel?: boolean;
  className?: string;
}

/**
 * How full something is right now, between two stems.
 *
 * **Use** for amounts that go up and down: disk space, connections, an error budget. Set
 * `limit` when there is a point at which someone should act.
 *
 * **Avoid** it for work that moves toward an end: use `Progress`.
 */
export function Meter({
  label,
  value,
  min = 0,
  max = 100,
  limit,
  danger = "above",
  format,
  hideLabel,
  className,
}: MeterProps) {
  const trouble = limit !== undefined && (danger === "above" ? value >= limit : value <= limit);
  const text = format?.(value) ?? `${Math.round(((value - min) / (max - min)) * 100)}%`;
  return (
    <BaseMeter.Root
      value={value}
      min={min}
      max={max}
      aria-valuetext={text}
      className={cn("grid grid-cols-[1fr_auto] gap-x-4 gap-y-2", className)}
    >
      <BaseMeter.Label className={cn("type-small", hideLabel && "sr-only")}>{label}</BaseMeter.Label>
      <BaseMeter.Value
        className={cn(
          "type-small font-medium tabular-nums",
          trouble && "text-destructive-text",
          hideLabel && "sr-only",
        )}
      >
        {() => text}
      </BaseMeter.Value>
      <BaseMeter.Track className={cn(track, "col-span-2")}>
        <BaseMeter.Indicator className={cn(fill, trouble ? "bg-destructive" : "bg-signal")} />
        {limit !== undefined && (
          <span
            aria-hidden
            className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-foreground"
            style={{ left: `${((limit - min) / (max - min)) * 100}%` }}
          />
        )}
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}

export interface ProgressProps {
  /** What is being done: "Uploading 3 files". */
  label: React.ReactNode;
  /** 0 to `max`, or `null` while the length is unknown. */
  value: number | null;
  /** @default 100 */
  max?: number;
  /** How the number is written. The default is a percentage. */
  format?: (value: number) => string;
  /** Hides the label and the number, but not from screen readers. */
  hideLabel?: boolean;
  className?: string;
}

/**
 * How far a task has come.
 *
 * **Use** for work that takes longer than a few seconds and has an end: an upload, an import,
 * a course. Pass `value={null}` until the length is known.
 */
export function Progress({ label, value, max = 100, format, hideLabel, className }: ProgressProps) {
  const text = value === null ? "" : (format?.(value) ?? `${Math.round((value / max) * 100)}%`);
  return (
    <BaseProgress.Root
      value={value}
      max={max}
      aria-valuetext={text || undefined}
      className={cn("grid grid-cols-[1fr_auto] gap-x-4 gap-y-2", className)}
    >
      <BaseProgress.Label className={cn("type-small", hideLabel && "sr-only")}>{label}</BaseProgress.Label>
      <BaseProgress.Value className={cn("type-small font-medium tabular-nums", hideLabel && "sr-only")}>
        {() => text}
      </BaseProgress.Value>
      <BaseProgress.Track className={cn(track, "col-span-2")}>
        <BaseProgress.Indicator
          className={cn(fill, "bg-signal data-indeterminate:w-1/3! data-indeterminate:progress-roam")}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
