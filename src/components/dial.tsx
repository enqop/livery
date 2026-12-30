"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";
import { RollingNumber } from "./rolling-number.js";

export interface DialProps {
  /** What is measured: "Storage used". Read by screen readers. */
  label: string;
  value: number;
  /** @default 0 */
  min?: number;
  /** @default 100 */
  max?: number;
  /** @default 1 */
  step?: number;
  /** Set smaller, after the number. @default "%" */
  unit?: string;
  /** A few words under the number. */
  caption?: React.ReactNode;
  /** Makes it a control: the end of the ring can be dragged, and the arrow keys work. */
  onValueChange?: (value: number) => void;
  /** `ring` shows how full something is. `knob` is a metal knob to turn, for a control. @default "ring" */
  look?: "ring" | "knob";
  /** Sets the size: `w-56`. @default "w-48" */
  className?: string;
}

const TICKS = 60;
const RADIUS = 47.5;
const around = 2 * Math.PI * RADIUS;

function Ticks({ passed }: { passed?: boolean }) {
  const dash = (count: number, width: number) => `${width} ${around / count - width}`;
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className="dial-ticks -rotate-90"
      data-passed={passed ? "" : undefined}
    >
      <circle
        cx="50"
        cy="50"
        r={RADIUS}
        strokeWidth="3"
        strokeDasharray={dash(TICKS, 0.55)}
        strokeDashoffset="0.275"
      />
      <circle
        cx="50"
        cy="50"
        r={RADIUS - 0.9}
        strokeWidth="4.8"
        strokeDasharray={`0.8 ${(2 * Math.PI * (RADIUS - 0.9)) / 12 - 0.8}`}
        strokeDashoffset="0.4"
      />
    </svg>
  );
}

/**
 * A number on a ring, with the digits in the middle. It can be a gauge or a control.
 *
 * **Use** for the one value a page is about: a score, a load, a temperature someone sets.
 *
 * **Avoid** more than two on a page: rows of rings are hard to compare. Use `Meter` for those.
 */
export function Dial({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = "%",
  caption,
  onValueChange,
  look = "ring",
  className,
}: DialProps) {
  const [held, setHeld] = React.useState(false);
  const share = Math.min(1, Math.max(0, (value - min) / (max - min || 1)));

  const turn = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    const angle =
      look === "knob"
        ? // A knob starts at the lower left and leaves the lowest quarter free.
          Math.min(1, ((Math.atan2(x, -y) / (2 * Math.PI) + 1.375) % 1) / 0.75)
        : (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
    // Past the top it stops at the end, and doesn't start again from zero.
    const next = Math.abs(angle - share) > 0.5 ? (share > 0.5 ? 1 : 0) : angle;
    const stepped = Math.round((min + next * (max - min)) / step) * step;
    if (stepped !== value) onValueChange?.(Number(stepped.toFixed(6)));
  };

  const semantics = onValueChange
    ? {}
    : {
        role: "meter",
        "aria-label": label,
        "aria-valuenow": value,
        "aria-valuemin": min,
        "aria-valuemax": max,
        "aria-valuetext": `${value}${unit}`,
      };
  return (
    <div
      className={cn("dial w-48 shrink-0", className)}
      data-held={held ? "" : undefined}
      style={{ "--dial": share } as React.CSSProperties}
      {...semantics}
    >
      {look === "knob" ? (
        <>
          <div className="dial-scale" />
          <div className="dial-body" />
          <div className="dial-mark" />
          <div className="dial-face" />
        </>
      ) : (
        <>
          <Ticks />
          <Ticks passed />
          <div className="dial-track" />
          <div className="dial-arc" />
          <div className="dial-start" />
          <div className="dial-end" />
        </>
      )}
      <div
        aria-hidden="true"
        className={cn(
          "inset-0 flex flex-col items-center justify-center gap-[2cqw] text-center",
          look === "knob" && "text-white",
        )}
      >
        <span
          className={cn(
            "flex items-baseline font-(--display-weight) font-heading leading-none tracking-(--display-tracking)",
            look === "knob" ? "text-[14cqw]" : "text-[21cqw]",
          )}
        >
          <RollingNumber value={value} />
          <span className="ms-[0.08em] text-[0.5em]">{unit}</span>
        </span>
        {caption && look === "ring" && (
          <span className="max-w-[52cqw] text-balance text-[max(0.75rem,5.6cqw)] text-muted-foreground leading-tight">
            {caption}
          </span>
        )}
      </div>
      {caption && look === "knob" && (
        <span className="inset-x-0 bottom-0 text-center text-[max(0.75rem,5.6cqw)] text-muted-foreground leading-tight">
          {caption}
        </span>
      )}
      {onValueChange && (
        <input
          type="range"
          aria-label={label}
          aria-valuetext={`${value}${unit}`}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onValueChange(Number(event.target.value))}
          onPointerDown={(event) => {
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            event.currentTarget.setPointerCapture(event.pointerId);
            turn(event);
          }}
          onPointerMove={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
            setHeld(true);
            turn(event);
          }}
          onPointerUp={() => setHeld(false)}
          onPointerCancel={() => setHeld(false)}
          className="inset-0 m-0 size-full cursor-grab touch-none appearance-none rounded-full bg-transparent active:cursor-grabbing [&::-moz-range-thumb]:opacity-0 [&::-webkit-slider-thumb]:opacity-0"
        />
      )}
    </div>
  );
}
