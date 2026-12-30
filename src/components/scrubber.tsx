"use client";

import { cn } from "../lib/cn.js";

export interface ScrubberProps {
  /** What is moved through: "Position in the recording". Read by screen readers. */
  label: string;
  value: number;
  onValueChange?: (value: number) => void;
  /** @default 0 */
  min?: number;
  /** @default 100 */
  max?: number;
  /** @default 1 */
  step?: number;
  /** The height of each bar from 0 to 1, such as the loudness of a sound. Left out, it is a ruler. */
  levels?: readonly number[];
  /** How the value is read out: `(value) => \`${value} seconds\``. */
  format?: (value: number) => string;
  disabled?: boolean;
  className?: string;
}

const ruler = Array.from({ length: 41 }, (_, index) => (index % 5 === 0 ? 0.62 : 0.4));

/**
 * A way through something long: a recording, a day, a history. The bars rise around the handle.
 *
 * **Use** when the position matters more than the number, and moving it shows something at once.
 *
 * **Avoid** it for an ordinary setting: use `Slider`.
 */
export function Scrubber({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  levels = ruler,
  format = String,
  disabled,
  className,
}: ScrubberProps) {
  const at = (value - min) / (max - min || 1);
  return (
    <div
      className={cn(
        "group/scrubber relative flex h-14 w-full min-w-0 items-center justify-between has-focus-visible:rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-4 has-disabled:opacity-50",
        className,
      )}
    >
      {levels.map((level, index) => {
        const place = levels.length > 1 ? index / (levels.length - 1) : 0;
        const near = Math.exp(-(((place - at) * 16) ** 2));
        return (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: a bar is its place.
            key={index}
            aria-hidden="true"
            className={cn(
              "w-[3px] shrink rounded-full transition-[height,background-color] duration-(--duration-base) ease-(--ease-move)",
              place <= at ? "bg-signal" : "bg-foreground/28",
            )}
            style={{ height: `${Math.min(1, Math.max(0.08, level) + near * 0.34) * 100}%` }}
          />
        );
      })}
      <span
        aria-hidden="true"
        className="absolute flex h-[86%] w-4 -translate-x-1/2 items-center justify-center rounded-full bg-foreground shadow-fill transition-[scale] duration-(--duration-base) ease-(--ease-settle) group-hover/scrubber:scale-105 group-active/scrubber:scale-x-125"
        style={{ left: `${at * 100}%` }}
      >
        <span className="h-1/4 w-0.5 rounded-full bg-background" />
      </span>
      <input
        type="range"
        aria-label={label}
        aria-valuetext={format(value)}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange?.(Number(event.target.value))}
        className="absolute -inset-x-2 inset-y-0 m-0 h-full w-[calc(100%+1rem)] cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-moz-range-thumb]:w-4 [&::-webkit-slider-thumb]:h-14 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none"
      />
    </div>
  );
}
