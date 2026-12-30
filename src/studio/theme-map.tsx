"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";
import { mixAt, places, type Recipe, type ShippedTheme } from "../theme/index.js";
import { StudioStyle } from "./style.js";
import type { Point } from "./use-studio.js";

export interface ThemeMapProps {
  /** Where the handle is. `null` when the theme is somewhere else than on the map. */
  point: Point | null;
  /** Called for every step the handle takes, with the mix at that point. */
  onPointChange: (point: Point, recipe: Recipe) => void;
  className?: string;
}

const STEP = 13;

interface Dot {
  x: number;
  y: number;
  color: string;
  radius: number;
  size: number;
}

const fields = new Map<string, Dot[]>();

/** One dot for every place: its colour is the signal there, its corners and its size too. */
function field(columns: number, rows: number) {
  const key = `${columns} ${rows}`;
  const known = fields.get(key);
  if (known) return known;
  const dots = Array.from({ length: columns * rows }, (_, index) => {
    const x = ((index % columns) + 0.5) / columns;
    const y = (Math.floor(index / columns) + 0.5) / rows;
    const { signal, radius = 0.5, density = 0.5 } = mixAt("x", x, y);
    return { x, y, color: signal, radius, size: 3.4 + density * 2.6 };
  });
  fields.set(key, dots);
  return dots;
}

/**
 * All themes as places on a map. The handle can be put anywhere, and what lies between two
 * themes is a mix of both: calm to loud from left to right, roomy to dense from top to bottom.
 *
 * ```tsx
 * const [point, setPoint] = React.useState<Point | null>({ x: 0.5, y: 0.5 });
 * <ThemeMap point={point} onPointChange={(point, recipe) => { setPoint(point); show(recipe); }} />
 * ```
 */
export function ThemeMap({ point, onPointChange, className }: ThemeMapProps) {
  const box = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const last = React.useRef<Point>(point ?? { x: 0.5, y: 0.34 });
  if (point) last.current = point;
  const at = last.current;

  const draw = React.useCallback(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const { clientWidth: width, clientHeight: height } = element;
    const ratio = window.devicePixelRatio || 1;
    if (element.width !== Math.round(width * ratio)) element.width = Math.round(width * ratio);
    if (element.height !== Math.round(height * ratio)) element.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    for (const dot of field(Math.max(1, Math.round(width / STEP)), Math.max(1, Math.round(height / STEP)))) {
      const x = dot.x * width;
      const y = dot.y * height;
      const near = Math.exp(
        -(((x - last.current.x * width) ** 2 + (y - last.current.y * height) ** 2) / 1500),
      );
      const size = dot.size * (1 + near * 1.15);
      context.globalAlpha = 0.5 + near * 0.5;
      context.fillStyle = dot.color;
      context.beginPath();
      context.roundRect(x - size / 2, y - size / 2, size, size, (size / 2) * dot.radius);
      context.fill();
    }
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: the dots around the handle are larger.
  React.useLayoutEffect(draw, [draw, at.x, at.y]);
  React.useEffect(() => {
    const observer = new ResizeObserver(() => requestAnimationFrame(draw));
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [draw]);

  /* ---- The handle follows with a little weight, and the page with it. ---- */

  const change = React.useRef(onPointChange);
  React.useEffect(() => {
    change.current = onPointChange;
  });
  const goal = React.useRef<Point>(at);
  const frame = React.useRef(0);
  React.useEffect(() => () => cancelAnimationFrame(frame.current), []);
  // When the point changes and the handle didn't do it, someone chose another theme. Then the
  // handle doesn't finish its way.
  const sent = React.useRef(new Set<string>());
  const key = point && `${point.x} ${point.y}`;
  React.useEffect(() => {
    if (key === null || !sent.current.has(key)) cancelAnimationFrame(frame.current);
  }, [key]);

  const head = (x: number, y: number) => {
    goal.current = { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
    const put = (next: Point) => {
      last.current = next;
      sent.current.add(`${next.x} ${next.y}`);
      change.current(next, mixAt("mix", next.x, next.y));
    };
    cancelAnimationFrame(frame.current);
    sent.current.clear();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return put(goal.current);
    let time = performance.now();
    const turn = (now: number) => {
      const share = 1 - Math.exp(-(now - time) / 70);
      time = now;
      const { x, y } = last.current;
      const [dx, dy] = [goal.current.x - x, goal.current.y - y];
      if (Math.hypot(dx, dy) < 0.004) return put(goal.current);
      put({ x: x + dx * share, y: y + dy * share });
      frame.current = requestAnimationFrame(turn);
    };
    frame.current = requestAnimationFrame(turn);
  };

  const follow = (event: React.PointerEvent<HTMLElement>) => {
    const area = event.currentTarget.getBoundingClientRect();
    head((event.clientX - area.left) / area.width, (event.clientY - area.top) / area.height);
  };

  const { signal } = mixAt("x", at.x, at.y);
  return (
    // Everything a pointer does here, the names and the two ranges do for keys.
    <div
      ref={box}
      className={cn("enqop-map", className)}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        // A press on a name goes to its place. From there it can be dragged on.
        const name = event.target instanceof HTMLElement && event.target.dataset.place;
        if (name) head(...places[name as ShippedTheme]);
        else follow(event);
      }}
      onPointerMove={(event) => {
        const { currentTarget, pointerId, movementX, movementY } = event;
        if (currentTarget.hasPointerCapture(pointerId) && (movementX || movementY)) follow(event);
      }}
    >
      <StudioStyle />
      <canvas ref={canvas} />
      {(Object.keys(places) as ShippedTheme[]).map((name) => {
        const [x, y] = places[name];
        return (
          <button
            key={name}
            type="button"
            className="enqop-map-place"
            data-place={name}
            data-above={y > 0.7 ? "" : undefined}
            style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
            aria-pressed={point !== null && Math.hypot(point.x - x, point.y - y) < 0.035}
            onClick={() => head(x, y)}
          >
            {name}
          </button>
        );
      })}
      <div
        className="enqop-map-handle"
        data-away={point ? undefined : ""}
        style={{ left: `${at.x * 100}%`, top: `${at.y * 100}%`, "--at": signal } as React.CSSProperties}
      >
        {(["x", "y"] as const).map((axis) => (
          <input
            key={axis}
            type="range"
            aria-label={axis === "x" ? "Calm to loud" : "Roomy to dense"}
            aria-orientation={axis === "x" ? "horizontal" : "vertical"}
            min={0}
            max={100}
            value={Math.round(at[axis] * 100)}
            onChange={(event) =>
              head(
                axis === "x" ? Number(event.target.value) / 100 : goal.current.x,
                axis === "y" ? Number(event.target.value) / 100 : goal.current.y,
              )
            }
            onKeyDown={(event) => {
              // Down is a larger number here, as on a map. In a range it is a smaller one.
              const steps = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
              const [dx = 0, dy = 0] = steps[event.key as keyof typeof steps] ?? [];
              if (!dx && !dy) return;
              event.preventDefault();
              const size = event.shiftKey ? 0.1 : 0.03;
              head(goal.current.x + dx * size, goal.current.y + dy * size);
            }}
          />
        ))}
      </div>
    </div>
  );
}
