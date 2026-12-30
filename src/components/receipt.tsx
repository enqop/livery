"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";
import { Button } from "./button.js";

export interface ReceiptLine {
  label: string;
  /** Already written out: "$18.00". */
  amount: string;
  /** How many. Shown before the label. */
  count?: number;
}

export interface ReceiptProps {
  title: string;
  /** A date, a number. */
  note?: React.ReactNode;
  lines: readonly ReceiptLine[];
  /** Already written out: "$49.50". */
  total: string;
  /** @default "Total" */
  totalLabel?: string;
  /** A reference people may need later. It is printed with bars above it. */
  code?: string;
  /** Lets people tear it off, by pulling or with a button. Called when it is gone. */
  onTake?: () => void;
  /** @default "Tear it off" */
  takeLabel?: string;
  className?: string;
}

/** Bars made from the characters, so the same code always looks the same. */
const bars = (code: string) => {
  let x = 0;
  const all = [...code.repeat(Math.ceil(26 / code.length))].slice(0, 26).map((letter, index) => {
    const n = letter.charCodeAt(0) + index * 7;
    const bar = { x, width: 1 + (n % 3) };
    x += bar.width + 1 + (n % 2);
    return bar;
  });
  return { all, width: x };
};

/**
 * What was paid, on paper that comes out of a slot line by line.
 *
 * **Use** right after somebody pays or orders, where the result deserves a moment.
 *
 * **Avoid** it for old invoices and long lists: use `Table`.
 */
export function Receipt({
  title,
  note,
  lines,
  total,
  totalLabel = "Total",
  code,
  onTake,
  takeLabel = "Tear it off",
  className,
}: ReceiptProps) {
  const [pull, setPull] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const [torn, setTorn] = React.useState(false);
  const start = React.useRef(0);
  const printed = code ? bars(code) : null;

  const tear = () => {
    setHeld(false);
    setTorn(true);
  };
  return (
    <div className={cn("receipt w-72 max-w-full", className)}>
      <div aria-hidden="true" className="receipt-slot" />
      <div className="receipt-out">
        <div
          className={cn("receipt-paper", onTake && "touch-none cursor-grab active:cursor-grabbing")}
          data-held={held ? "" : undefined}
          data-torn={torn ? "" : undefined}
          style={{ "--pull": `${pull}px` } as React.CSSProperties}
          onAnimationEnd={(event) => {
            if (torn && event.animationName === "receipt-fall") onTake?.();
          }}
          onPointerDown={(event) => {
            if (!onTake || torn) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            start.current = event.clientY;
            setHeld(true);
          }}
          onPointerMove={(event) => {
            if (!held) return;
            const next = Math.max(0, event.clientY - start.current);
            // The paper holds on, and then it gives.
            if (next > 90) tear();
            setPull(Math.min(26, next * 0.3));
          }}
          onPointerUp={() => {
            setHeld(false);
            if (!torn) setPull(0);
          }}
          onPointerCancel={() => {
            setHeld(false);
            setPull(0);
          }}
        >
          <p className="type-heading text-center">{title}</p>
          {note && <p className="type-caption mt-0.5 text-center text-muted-foreground">{note}</p>}
          <dl className="type-small mt-4 flex flex-col gap-1.5 border-separator border-y border-dashed py-3 font-mono">
            {lines.map((line) => (
              <div key={line.label} className="flex justify-between gap-4">
                <dt className="min-w-0">
                  {line.count !== undefined && (
                    <span className="me-2 text-muted-foreground">{line.count}</span>
                  )}
                  {line.label}
                </dt>
                <dd className="tabular-nums">{line.amount}</dd>
              </div>
            ))}
          </dl>
          <p className="type-subheading mt-3 flex justify-between gap-4 tabular-nums">
            <span>{totalLabel}</span>
            <span>{total}</span>
          </p>
          {printed && (
            <div className="mt-4">
              <svg
                viewBox={`0 0 ${printed.width} 16`}
                preserveAspectRatio="none"
                fill="currentColor"
                aria-hidden="true"
                className="h-11 w-full"
              >
                {printed.all.map((bar) => (
                  <rect key={bar.x} x={bar.x} width={bar.width} height="16" />
                ))}
              </svg>
              <p className="type-caption mt-1.5 text-center font-mono text-muted-foreground">{code}</p>
            </div>
          )}
        </div>
      </div>
      {onTake && (
        <Button variant="ghost" size="sm" className="mx-auto mt-3 flex" disabled={torn} onClick={tear}>
          {takeLabel}
        </Button>
      )}
    </div>
  );
}
