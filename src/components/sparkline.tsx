import type * as React from "react";
import { cn } from "../lib/cn.js";

export interface SparklineProps extends Omit<React.ComponentProps<"svg">, "values"> {
  /** At least two numbers, oldest first. */
  values: number[];
  /** What the line shows, in words: "Requests over the last hour, rising from 40 to 120". */
  label: string;
  /** Fixes the bottom and the top of the scale. The default is the data's own range. */
  domain?: [min: number, max: number];
}

/**
 * The shape of a number over time, small enough to sit beside it.
 *
 * **Use** inside a `Stat` or a table cell. The dot marks the latest value.
 *
 * **Avoid** it when people need to read exact values. Draw a chart with axes instead, with the
 * colours `chart-1` to `chart-5`.
 */
export function Sparkline({ values, label, domain, className, ...props }: SparklineProps) {
  const [min, max] = domain ?? [Math.min(...values), Math.max(...values)];
  const range = max - min || 1;
  const points = values.map(
    (value, index) =>
      [(index / Math.max(1, values.length - 1)) * 100, 100 - ((value - min) / range) * 100] as const,
  );
  const line = points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
  const last = points.at(-1) ?? [100, 100];
  return (
    <span className={cn("relative me-1.5 block h-10", className)}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        role="img"
        aria-label={label}
        className="size-full overflow-visible"
        {...props}
      >
        <polygon points={`0,100 ${line} 100,100`} fill="currentColor" opacity="0.08" />
        <polyline
          points={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        aria-hidden
        className="absolute size-2.5 -translate-1/2 rounded-full border-2 border-current bg-signal"
        style={{ left: `${last[0]}%`, top: `${last[1]}%` }}
      />
    </span>
  );
}
