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
/** How far from the handle its light reaches. */
const GLOW = 84;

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
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const resting = React.useRef<{
    picture: HTMLCanvasElement;
    dots: Dot[];
    wide: number;
    high: number;
  }>(null);
  const moving = React.useRef(false);
  // Known from the observer. Asking the page while its theme changes would make it work twice.
  const room = React.useRef({ width: 0, height: 0 });
  const area = React.useRef<DOMRect>(null);
  const handle = React.useRef<HTMLDivElement>(null);
  // Without a point the handle stays where it was.
  const [kept, setKept] = React.useState<Point>(point ?? { x: 0.5, y: 0.34 });
  if (point && (point.x !== kept.x || point.y !== kept.y)) setKept(point);
  // Where the handle is right now. It moves on every frame, and React doesn't have to know: a
  // page that takes long to change its theme then can't hold it up.
  const [first] = React.useState(kept);
  const live = React.useRef<Point>(kept);

  const draw = React.useCallback(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const { width, height } = room.current;
    if (!width || !height) return;
    const ratio = window.devicePixelRatio || 1;
    const [wide, high] = [Math.round(width * ratio), Math.round(height * ratio)];
    if (element.width !== wide) element.width = wide;
    if (element.height !== high) element.height = high;
    // The map can grow a little with the theme. On its way the handle doesn't wait for new dots.
    const known = resting.current;
    const fresh = !known || (!moving.current && (known.wide !== wide || known.high !== high));
    const columns = Math.max(1, Math.round(width / STEP));
    const rows = Math.max(1, Math.round(height / STEP));
    const dots = fresh || !known ? field(columns, rows) : known.dots;
    const place = (target: CanvasRenderingContext2D, dot: Dot, near: number) => {
      const size = dot.size * (1 + near * 1.15);
      target.globalAlpha = 0.5 + near * 0.5;
      target.fillStyle = dot.color;
      target.beginPath();
      target.roundRect(
        dot.x * width - size / 2,
        dot.y * height - size / 2,
        size,
        size,
        (size / 2) * dot.radius,
      );
      target.fill();
    };
    // The dots at rest are painted once. After that only the ones around the handle are.
    let picture = known?.picture;
    if (fresh || !picture) {
      picture = document.createElement("canvas");
      picture.width = wide;
      picture.height = high;
      const quiet = picture.getContext("2d");
      if (!quiet) return;
      quiet.scale(ratio, ratio);
      for (const dot of dots) place(quiet, dot, 0);
      resting.current = { picture, dots, wide, high };
    }
    const [x, y] = [live.current.x * width, live.current.y * height];
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalAlpha = 1;
    context.clearRect(0, 0, wide, high);
    context.save();
    context.beginPath();
    context.rect(0, 0, wide, high);
    // Whole pixels, so that no seam shows between the two parts.
    const [left, top, side] = [x - GLOW, y - GLOW, GLOW * 2].map((edge) => Math.round(edge * ratio)) as [
      number,
      number,
      number,
    ];
    context.rect(left, top, side, side);
    context.clip("evenodd");
    context.drawImage(picture, 0, 0, wide, high);
    context.restore();
    context.save();
    context.beginPath();
    context.rect(left, top, side, side);
    context.clip();
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    for (const dot of dots) {
      const [dx, dy] = [dot.x * width - x, dot.y * height - y];
      if (Math.abs(dx) < GLOW + STEP && Math.abs(dy) < GLOW + STEP)
        place(context, dot, Math.exp(-(dx * dx + dy * dy) / 1500));
    }
    context.restore();
  }, []);

  /** Puts the handle somewhere, in the colour of that place. */
  const stand = React.useCallback(
    (next: Point) => {
      live.current = next;
      const { style } = handle.current ?? {};
      if (style) {
        style.left = `${next.x * 100}%`;
        style.top = `${next.y * 100}%`;
        style.setProperty("--at", mixAt("x", next.x, next.y).signal);
      }
      draw();
    },
    [draw],
  );

  React.useLayoutEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const measure = () => {
      room.current = { width: element.clientWidth, height: element.clientHeight };
    };
    measure();
    stand(live.current);
    const observer = new ResizeObserver(() => {
      measure();
      requestAnimationFrame(draw);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [draw, stand]);

  /* ---- The handle follows with a little weight, and the page with it. ---- */

  const change = React.useRef(onPointChange);
  React.useEffect(() => {
    change.current = onPointChange;
  });
  const goal = React.useRef<Point>(kept);
  const frame = React.useRef(0);
  React.useEffect(() => () => cancelAnimationFrame(frame.current), []);
  // When the point changes and the handle didn't do it, someone chose another theme. Then the
  // handle goes there, and doesn't finish its way.
  const sent = React.useRef(new Set<string>());
  const { x: keptX, y: keptY } = kept;
  React.useLayoutEffect(() => {
    const { x, y } = live.current;
    if (moving.current ? sent.current.has(`${keptX} ${keptY}`) : x === keptX && y === keptY) return;
    cancelAnimationFrame(frame.current);
    moving.current = false;
    goal.current = { x: keptX, y: keptY };
    stand(goal.current);
  }, [keptX, keptY, stand]);
  // A theme that has no place on the map stops the handle too. Otherwise it would take over again.
  const away = !point;
  React.useLayoutEffect(() => {
    if (!away || !moving.current) return;
    cancelAnimationFrame(frame.current);
    moving.current = false;
    goal.current = live.current;
    draw();
  }, [away, draw]);

  const head = (x: number, y: number) => {
    goal.current = { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
    const tell = () => {
      const next = live.current;
      sent.current.add(`${next.x} ${next.y}`);
      change.current(next, mixAt("mix", next.x, next.y));
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cancelAnimationFrame(frame.current);
      stand(goal.current);
      return tell();
    }
    // It is on its way already, and only has another goal.
    if (moving.current) return;
    moving.current = true;
    sent.current.clear();
    let time = performance.now();
    // A page that needs long for a theme gets fewer of them, so that the handle stays smooth.
    let told = false;
    let rest = 0;
    const turn = (now: number) => {
      const passed = now - time;
      time = now;
      if (told) rest = passed < 24 ? 0 : Math.min(240, passed * 2);
      else rest -= passed;
      told = false;
      const { x, y } = live.current;
      const [dx, dy] = [goal.current.x - x, goal.current.y - y];
      if (Math.hypot(dx, dy) < 0.004) {
        moving.current = false;
        stand(goal.current);
        return tell();
      }
      const share = 1 - Math.exp(-passed / 55);
      stand({ x: x + dx * share, y: y + dy * share });
      if (rest <= 0) {
        told = true;
        tell();
      }
      frame.current = requestAnimationFrame(turn);
    };
    frame.current = requestAnimationFrame(turn);
  };

  const follow = (event: React.PointerEvent<HTMLElement>) => {
    const { left, top, width, height } = area.current ?? event.currentTarget.getBoundingClientRect();
    head((event.clientX - left) / width, (event.clientY - top) / height);
  };

  const at = point ?? kept;
  return (
    // Everything a pointer does here, the names and the two ranges do for keys.
    <div
      className={cn("enqop-map", className)}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        area.current = event.currentTarget.getBoundingClientRect();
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
        ref={handle}
        className="enqop-map-handle"
        data-away={point ? undefined : ""}
        // Only where it starts. After that `stand` moves it.
        style={{ left: `${first.x * 100}%`, top: `${first.y * 100}%` }}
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
