"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";

export interface JourneyPlace {
  /** Short: "LIS", "Draft". */
  name: string;
  /** The long form: "Lisbon". */
  note?: string;
}

export interface JourneyProps {
  /** What is on its way: "Flight to Tokyo". Read by screen readers. */
  label: string;
  from: JourneyPlace;
  to: JourneyPlace;
  /** How far it is, from 0 to 100. */
  value: number;
  /** The number people look for: "7h 55m". */
  figure?: React.ReactNode;
  /** What the figure is: "until landing". */
  caption?: React.ReactNode;
  /** A Lucide icon element that points to the right. It leans with the way. */
  icon?: React.ReactNode;
  /** Makes it a control: people can move along the way to look at another moment. */
  onValueChange?: (value: number) => void;
  className?: string;
}

/**
 * How far something is on its way between two places. The traveller follows the curve.
 *
 * **Use** for one thing that moves and that somebody waits for: a flight, a parcel, a release.
 *
 * **Avoid** it for stages with names (use `Steps`) and for a file or a job (use `Progress`).
 */
export function Journey({
  label,
  from,
  to,
  value,
  figure,
  caption,
  icon,
  onValueChange,
  className,
}: JourneyProps) {
  const [held, setHeld] = React.useState(false);
  const said = `${Math.round(value)}% of the way from ${from.note ?? from.name} to ${to.note ?? to.name}`;
  const semantics = onValueChange
    ? {}
    : {
        role: "progressbar",
        "aria-label": label,
        "aria-valuenow": Math.round(value),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuetext": said,
      };
  return (
    <div className={cn("w-full min-w-0", className)}>
      <div className="flex justify-between gap-4">
        {[from, to].map((place, index) => (
          <p key={place.name} className={cn("min-w-0", index === 1 && "text-end")}>
            <span className="type-heading block">{place.name}</span>
            {place.note && <span className="type-small block text-muted-foreground">{place.note}</span>}
          </p>
        ))}
      </div>
      <div
        className="journey"
        data-held={held ? "" : undefined}
        style={{ "--way": Math.min(1, Math.max(0, value / 100)) } as React.CSSProperties}
        {...semantics}
      >
        {["", "journey-done"].map((done) => (
          <svg key={done} viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true" className={done}>
            <path d="M0 34Q50 -34 100 34" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
        ))}
        <span aria-hidden="true" className={cn("journey-now", onValueChange && "journey-grip")}>
          {icon}
        </span>
        {onValueChange && (
          <input
            type="range"
            aria-label={label}
            aria-valuetext={said}
            min={0}
            max={100}
            value={value}
            onChange={(event) => onValueChange(Number(event.target.value))}
            onPointerDown={() => setHeld(true)}
            onPointerUp={() => setHeld(false)}
            onPointerCancel={() => setHeld(false)}
            className="absolute -inset-x-3 -inset-y-2 z-1 m-0 cursor-grab appearance-none rounded-control bg-transparent active:cursor-grabbing [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:opacity-0 [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:opacity-0"
          />
        )}
      </div>
      {(figure || caption) && (
        <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="type-title">{figure}</span>
          <span className="type-small text-muted-foreground">{caption}</span>
        </p>
      )}
    </div>
  );
}
