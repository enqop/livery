"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";

export type OrbState = "thinking" | "reading" | "searching" | "writing" | "listening";

export interface OrbProps {
  /** What the agent is doing. The dots flow from one shape to the next. @default "thinking" */
  state?: OrbState;
  /** Says it in words: "Reading the brief". @default the state */
  label?: string;
  /** Shows only the dots. The label is still read out. */
  hideLabel?: boolean;
  /** The width of the ball in pixels. @default 28 */
  size?: number;
  className?: string;
}

type Dot = readonly [x: number, y: number, z: number];
const turn = Math.PI * 2;
const golden = Math.PI * (3 - Math.sqrt(5));

/** Where dot `i` of `n` is, `t` seconds in, on a ball with a radius of 1. */
const shapes: Record<OrbState, (i: number, n: number, t: number) => Dot> = {
  // A loose ball that breathes.
  thinking(i, n, t) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const a = i * golden + t * 0.5;
    const swell = 0.84 + 0.13 * Math.sin(t * 1.8 + y * 3 + Math.cos(a) * 2);
    return [Math.cos(a) * r * swell, y * swell, Math.sin(a) * r * swell];
  },
  // Lines around a ball, with a wave that goes down the page.
  reading(i, n, t) {
    const rows = 7;
    const row = i % rows;
    const y = 0.86 - (row / (rows - 1)) * 1.72;
    const line = Math.max(0, 1 - Math.abs(((t * 0.7) % 1.4) * 2.2 - 1.1 + y) * 3);
    const r = Math.sqrt(1 - y * y) * (0.92 + line * 0.16);
    const a = (Math.floor(i / rows) / Math.ceil(n / rows)) * turn + t * 0.35;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  },
  // A tilted ring that sweeps through a ball.
  searching(i, n, t) {
    const a = (i / n) * turn * 2;
    if (i % 2) {
      const x = Math.cos(a);
      const z = Math.sin(a);
      const lean = t * 1.7;
      return [x, z * Math.sin(lean), z * Math.cos(lean)];
    }
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y) * 0.62;
    return [Math.cos(i * golden - t) * r, y * 0.62, Math.sin(i * golden - t) * r];
  },
  // A ring that rolls through itself, like thread on a spool.
  writing(i, n, t) {
    const a = i * golden + t * 1.6;
    const big = (i / n) * turn + t * 0.4;
    const tube = 0.62 + 0.3 * Math.cos(a);
    return [Math.cos(big) * tube, Math.sin(a) * 0.3 + Math.sin(big) * 0.45, Math.sin(big) * tube];
  },
  // Rings that go out from the middle, seen from above.
  listening(i, n, t) {
    const rings = 4;
    const r = ((i % rings) + ((t * 0.45) % 1) + 0.2) / (rings + 0.2);
    const a = (Math.floor(i / rings) / Math.ceil(n / rings)) * turn;
    return [Math.cos(a) * r, Math.sin(r * 9 - t * 4) * 0.09, Math.sin(a) * r];
  },
};
const words: Record<OrbState, string> = {
  thinking: "Thinking",
  reading: "Reading",
  searching: "Searching",
  writing: "Writing",
  listening: "Listening",
};
const ease = (p: number) => 1 - (1 - p) ** 3;

/**
 * A small ball of dots that shows what an agent is doing, with the words beside it. It takes the
 * colour of the text around it.
 *
 * **Use** while an agent works and the kind of work changes: it reads, then searches, then writes.
 *
 * **Avoid** it for a wait that is always the same: use `Spinner`. Show one at a time.
 */
export function Orb({ state = "thinking", label, hideLabel, size = 28, className }: OrbProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const change = React.useRef({ from: state, to: state, since: -10 });

  React.useEffect(() => {
    const now = change.current;
    if (now.to !== state) change.current = { from: now.to, to: state, since: performance.now() / 1000 };
  }, [state]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: with less motion it is drawn once for each state
  React.useEffect(() => {
    const element = canvas.current;
    const pen = element?.getContext("2d");
    if (!element || !pen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sharp = Math.min(2, window.devicePixelRatio || 1);
    element.width = size * sharp;
    element.height = size * sharp;
    const count = Math.round(Math.min(420, 46 + size * 2.1));
    const dot = Math.max(0.55, size / 150);
    let frame = 0;
    let tick = 0;

    const draw = (time: number) => {
      const t = time / 1000;
      const { from, to, since } = change.current;
      const part = still ? 1 : ease(Math.min(1, Math.max(0, (t - since) / 0.9)));
      // The colour of the text can change with the theme.
      if (tick++ % 20 === 0) pen.fillStyle = getComputedStyle(element).color;
      pen.setTransform(sharp, 0, 0, sharp, (size / 2) * sharp, (size / 2) * sharp);
      pen.clearRect(-size / 2, -size / 2, size, size);
      const lean = to === "listening" ? 0.4 + part * 0.5 : from === "listening" ? 0.9 - part * 0.5 : 0.4;
      const [sin, cos] = [Math.sin(lean), Math.cos(lean)];
      for (let i = 0; i < count; i++) {
        let [x, y, z] = shapes[to](i, count, t);
        if (part < 1) {
          const old = shapes[from](i, count, t);
          x = old[0] + (x - old[0]) * part;
          y = old[1] + (y - old[1]) * part;
          z = old[2] + (z - old[2]) * part;
        }
        const up = y * cos - z * sin;
        const near = (y * sin + z * cos + 1.1) / 2.2;
        const r = (size / 2 - dot * 2) * (0.86 + near * 0.12);
        pen.globalAlpha = Math.min(1, 0.16 + near * near * 0.9);
        pen.beginPath();
        pen.arc(x * r, up * r, dot * (0.6 + near * 0.8), 0, turn);
        pen.fill();
      }
    };
    if (still) {
      draw(1200);
      return;
    }
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    draw(performance.now());
    // Nothing is drawn while nobody can see it.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(loop);
    });
    seen.observe(element);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [size, state]);

  const text = label ?? words[state];
  return (
    <span role="status" className={cn("inline-flex items-center gap-2.5", className)}>
      {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas without a tabindex can't be focused */}
      <canvas ref={canvas} aria-hidden="true" className="shrink-0" style={{ width: size, height: size }} />
      <span key={text} className={hideLabel ? "sr-only" : "shimmer enter"}>
        {text}
      </span>
    </span>
  );
}
