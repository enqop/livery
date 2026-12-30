"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";

export interface ChartSeries {
  name: string;
  /** One number for each label in `x`. `null` leaves a gap. */
  values: (number | null)[];
  /**
   * Which of the theme's five chart colours it has. Set it when series can be filtered, so the ones
   * that stay keep their colour. The default is its position.
   */
  color?: 1 | 2 | 3 | 4 | 5;
}

export interface LineChartProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** What is measured, with its unit: "Response time in ms". Shown above the chart. */
  label: string;
  /** The label of each position, oldest first: times or dates. */
  x: string[];
  /** Up to five lines on the same scale. */
  series: ChartSeries[];
  /** How a number is written in the tooltip and on the scale. */
  format?: (value: number) => string;
  /** A line people compare with: an objective, a quota. */
  limit?: { value: number; label: string };
  /** Things that happened, by their position in `x`. */
  events?: { at: number; label: string }[];
  /** Fixes the bottom of the scale. @default 0 */
  min?: number;
  /** The height of the plot in CSS units. @default "13rem" */
  height?: string;
  /** Hides the label above the chart when a heading beside it says the same. */
  hideLabel?: boolean;
}

const colors = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"];
const strokes = ["stroke-chart-1", "stroke-chart-2", "stroke-chart-3", "stroke-chart-4", "stroke-chart-5"];
const fills = ["fill-chart-1", "fill-chart-2", "fill-chart-3", "fill-chart-4", "fill-chart-5"];

/** Round steps of 1, 2, 2.5 or 5 that cover the data in three to five lines. */
function scale(min: number, max: number) {
  const rough = (max - min || 1) / 4;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((unit) => unit * power).find((unit) => unit >= rough) ?? power * 10;
  const bottom = Math.floor(min / step) * step;
  const count = Math.ceil((max - bottom) / step - 1e-9);
  return Array.from({ length: count + 1 }, (_, index) => Number((bottom + index * step).toPrecision(12)));
}

/**
 * How numbers change over time, with exact values under the pointer or the arrow keys.
 *
 * ```tsx
 * <LineChart
 *   label="Response time in ms"
 *   x={["14:00", "14:05", "14:10"]}
 *   series={[{ name: "p95", values: [180, 212, 640] }]}
 *   limit={{ value: 500, label: "Objective" }}
 *   events={[{ at: 1, label: "Deploy 8f2c1a" }]}
 * />
 * ```
 *
 * **Use** for one to five series that share a unit. Screen readers get the numbers as a table.
 *
 * **Avoid** two units in one chart: draw two charts, one above the other. For the shape of one
 * number without a scale use `Sparkline`. For a few amounts to compare use a `Table` with `Meter`s.
 */
export function LineChart({
  label,
  x,
  series,
  format = (value) => value.toLocaleString("en"),
  limit,
  events = [],
  min = 0,
  height = "13rem",
  hideLabel,
  className,
  ...props
}: LineChartProps) {
  const [active, setActive] = React.useState<number | null>(null);
  const all = series.flatMap((line) => line.values.filter((value) => value !== null));
  const ticks = scale(Math.min(min, ...all), Math.max((limit?.value ?? 0) * 1.1, ...all));
  const bottom = ticks[0] ?? 0;
  const top = ticks.at(-1) ?? 1;
  const last = Math.max(1, x.length - 1);
  const left = (index: number) => (index / last) * 100;
  const down = (value: number) => 100 - ((value - bottom) / (top - bottom || 1)) * 100;
  const slot = (line: ChartSeries, index: number) => (line.color ?? index + 1) - 1;
  const read = (index: number) =>
    series
      .map((line) => {
        const value = line.values[index];
        return `${line.name} ${value === null || value === undefined ? "no data" : format(value)}`;
      })
      .join(", ");

  const paths = (values: (number | null)[]) => {
    const runs: string[][] = [[]];
    values.forEach((value, index) => {
      if (value === null) runs.push([]);
      else runs.at(-1)?.push(`${left(index).toFixed(2)},${down(value).toFixed(2)}`);
    });
    return runs.filter((run) => run.length > 0);
  };

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left) / box.width;
    setActive(Math.min(last, Math.max(0, Math.round(share * last))));
  };
  const press = (event: React.KeyboardEvent) => {
    const from = active ?? last;
    const next = { ArrowLeft: from - 1, ArrowRight: from + 1, Home: 0, End: last }[event.key];
    if (event.key === "Escape") setActive(null);
    if (next === undefined) return;
    event.preventDefault();
    setActive(Math.min(last, Math.max(0, next)));
  };

  const every = Math.ceil(x.length / 5);
  return (
    <figure className={cn("min-w-0", className)} {...props}>
      <figcaption
        className={cn(
          "mb-3 flex flex-wrap items-center gap-x-5 gap-y-1",
          hideLabel && series.length < 2 && "sr-only",
        )}
      >
        <span className={cn("type-small font-medium", hideLabel && "sr-only")}>{label}</span>
        {series.length > 1 && (
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {series.map((line, index) => (
              <span key={line.name} className="type-caption flex items-center gap-1.5 text-muted-foreground">
                <span aria-hidden className={cn("h-[3px] w-3.5 rounded-full", colors[slot(line, index)])} />
                {line.name}
              </span>
            ))}
          </span>
        )}
      </figcaption>

      <div className="type-caption grid grid-cols-[auto_1fr] gap-x-3 text-muted-foreground tabular-nums">
        <div aria-hidden className="relative" style={{ height }}>
          {/* The widest number, unseen, gives the column its width. */}
          <span className="invisible">
            {ticks.map(format).reduce((widest, text) => (text.length > widest.length ? text : widest), "")}
          </span>
          {ticks.map((tick) => (
            <span key={tick} className="absolute end-0 -translate-y-1/2" style={{ top: `${down(tick)}%` }}>
              {format(tick)}
            </span>
          ))}
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={active ?? last}
          aria-valuetext={`${x[active ?? last]}: ${read(active ?? last)}`}
          onPointerMove={move}
          onPointerDown={move}
          onPointerLeave={() => setActive(null)}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && setActive(last)}
          onBlur={() => setActive(null)}
          onKeyDown={press}
          className="relative touch-pan-y rounded-sm outline-offset-6"
          style={{ height }}
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              aria-hidden
              className={cn("absolute inset-x-0 h-px", tick === bottom ? "bg-input" : "bg-separator")}
              style={{ top: `${down(tick)}%` }}
            />
          ))}
          {events.map((event) => (
            <span
              key={`${event.at} ${event.label}`}
              className="absolute inset-y-0 border-foreground/60 border-s"
              style={{ left: `${left(event.at)}%` }}
            >
              <span
                className={cn(
                  "absolute top-1.5 whitespace-nowrap bg-card px-1.5 text-foreground",
                  left(event.at) > 60 ? "end-full" : "start-0",
                )}
              >
                {event.label}
              </span>
            </span>
          ))}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            {series.map((line, index) =>
              paths(line.values).map((points) => (
                <React.Fragment key={`${line.name} ${points[0]}`}>
                  {series.length === 1 && (
                    <polygon
                      points={`${points[0]?.split(",")[0]},100 ${points.join(" ")} ${points.at(-1)?.split(",")[0]},100`}
                      className={fills[slot(line, index)]}
                      opacity="0.1"
                    />
                  )}
                  <polyline
                    points={points.join(" ")}
                    fill="none"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className={strokes[slot(line, index)]}
                  />
                </React.Fragment>
              )),
            )}
            {limit && (
              <line
                x1="0"
                x2="100"
                y1={down(limit.value)}
                y2={down(limit.value)}
                strokeWidth="1.5"
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
                className="stroke-muted-foreground"
              />
            )}
          </svg>
          {limit && (
            <span
              className="absolute start-1 -translate-y-full bg-card/85 px-1 text-foreground"
              style={{ top: `${down(limit.value)}%` }}
            >
              {limit.label} {format(limit.value)}
            </span>
          )}

          {active !== null && (
            <div aria-hidden>
              <span className="absolute inset-y-0 w-px bg-foreground" style={{ left: `${left(active)}%` }} />
              {series.map((line, index) => {
                const value = line.values[active];
                if (value === null || value === undefined) return null;
                return (
                  <span
                    key={line.name}
                    className={cn(
                      "absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-card",
                      colors[slot(line, index)],
                    )}
                    style={{ left: `${left(active)}%`, top: `${down(value)}%` }}
                  />
                );
              })}
              <div
                className={cn(
                  "absolute top-1 z-1 w-max max-w-56 rounded-sm bg-foreground px-3 py-2 text-background",
                  left(active) > 55 ? "-translate-x-[calc(100%+0.75rem)]" : "translate-x-3",
                )}
                style={{ left: `${left(active)}%` }}
              >
                <p className="opacity-75">{x[active]}</p>
                {series.map((line, index) => {
                  const value = line.values[active];
                  return (
                    <p key={line.name} className="flex items-center gap-2">
                      {series.length > 1 && (
                        <span
                          className={cn(
                            "h-[3px] w-3 rounded-full ring-1 ring-background/40",
                            colors[slot(line, index)],
                          )}
                        />
                      )}
                      <strong className="font-semibold">
                        {value === null || value === undefined ? "No data" : format(value)}
                      </strong>
                      <span className="opacity-75">{line.name}</span>
                    </p>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <span />
        <div aria-hidden className="relative mt-2 h-5">
          {x.map((text, index) => {
            if (index % every !== 0) return null;
            return (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: a label is its position
                key={index}
                className={cn(
                  "absolute whitespace-nowrap",
                  index > 0 && (index === last ? "-translate-x-full" : "-translate-x-1/2"),
                )}
                style={{ left: `${left(index)}%` }}
              >
                {text}
              </span>
            );
          })}
        </div>
      </div>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Time</th>
            {series.map((line) => (
              <th key={line.name} scope="col">
                {line.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {x.map((text, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: a row is its position
            <tr key={index}>
              <th scope="row">{text}</th>
              {series.map((line) => {
                const value = line.values[index];
                return <td key={line.name}>{value === null || value === undefined ? "" : format(value)}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
