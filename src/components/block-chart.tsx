"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";

export interface BlockChartProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** What is measured, with its unit: "Visits by day and hour". Shown above the chart. */
  label: string;
  /** The names along the right side: days, regions. Up to about 12. */
  rows: readonly string[];
  /** The names along the left side: hours, machines. Up to about 24. */
  columns: readonly string[];
  /** One list for each row, with one number for each column. Numbers below zero count as zero. */
  values: readonly (readonly number[])[];
  /** The value of a block with the full height. @default the largest value */
  max?: number;
  /** Blocks above it turn red, and the label says how many there are. */
  limit?: { value: number; label: string };
  /** How a number is written. */
  format?: (value: number) => string;
  /** How high the highest block is, as a number of tiles. @default 2.4 */
  rise?: number;
  /** Hides the label when a heading beside it says the same. The value stays. */
  hideLabel?: boolean;
}

/** Half a tile is 20 wide and 10 high, which is the usual slope for this kind of drawing. */
const W = 20;
const H = 10;
/** The part of a tile that its block covers. */
const FILL = 0.86;
const FLAT = 2.5;

/**
 * Numbers in two directions as blocks that stand on a floor. The value under the pointer or the
 * arrow keys is written above it.
 *
 * ```tsx
 * <BlockChart
 *   label="Visits by day and hour"
 *   rows={["Mon", "Tue"]}
 *   columns={["09:00", "12:00", "15:00"]}
 *   values={[[120, 340, 210], [90, 410, 260]]}
 * />
 * ```
 *
 * **Use** to show where the peaks are: activity by day and hour, load by region and machine.
 * Screen readers get the numbers as a table.
 *
 * **Avoid** it when small differences matter, because a high block hides part of the one behind
 * it: use `LineChart` or a `Table`. Show one on a page.
 */
export function BlockChart({
  label,
  rows,
  columns,
  values,
  max,
  limit,
  format = (value) => value.toLocaleString("en"),
  rise = 2.4,
  hideLabel,
  className,
  ...props
}: BlockChartProps) {
  const plot = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(480);
  const [active, setActive] = React.useState<{ row: number; column: number } | null>(null);
  React.useEffect(() => {
    if (!plot.current) return;
    const watch = new ResizeObserver(([entry]) => entry && setWidth(entry.contentRect.width));
    watch.observe(plot.current);
    return () => watch.disconnect();
  }, []);

  const [R, C] = [rows.length, columns.length];
  const value = (row: number, column: number) => values[row]?.[column] ?? 0;
  const cells = rows.flatMap((_, row) =>
    columns.map((_, column) => ({ row, column, value: value(row, column) })),
  );
  if (cells.length === 0) return null;
  const highest = cells.reduce((best, cell) => (cell.value > best.value ? cell : best));
  const top = max ?? (highest.value || 1);
  const over = limit ? cells.filter((cell) => cell.value > limit.value).length : 0;
  // Without a pointer it says where the peak is.
  const shown = active && active.row < R && active.column < C ? active : highest;

  // The floor is a diamond. Its left corner is the last row and its right corner the last column.
  const tall = rise * W;
  const box = { left: -R * W, top: -tall - H, width: (R + C) * W, height: (R + C) * H + tall + H + 4 };
  const across = (x: number) => `${((x - box.left) / box.width) * 100}%`;
  const down = (y: number) => `${((y - box.top) / box.height) * 100}%`;
  // Names that would touch each other are left out.
  const every = Math.max(1, Math.ceil(17 / ((width / box.width) * H * 0.82)));

  const press = (event: React.KeyboardEvent) => {
    const { row, column } = shown;
    const next = {
      ArrowLeft: [row, column - 1],
      ArrowRight: [row, column + 1],
      ArrowUp: [row - 1, column],
      ArrowDown: [row + 1, column],
      Home: [row, 0],
      End: [row, C - 1],
    }[event.key];
    if (event.key === "Escape") setActive(null);
    if (!next) return;
    event.preventDefault();
    const [nextRow = 0, nextColumn = 0] = next;
    setActive({
      row: Math.min(R - 1, Math.max(0, nextRow)),
      column: Math.min(C - 1, Math.max(0, nextColumn)),
    });
  };
  const point = (event: React.PointerEvent) => {
    const at = (event.target as Element).closest<SVGElement>("[data-cell]")?.dataset.cell;
    setActive(at === undefined ? null : { row: Math.floor(Number(at) / C), column: Number(at) % C });
  };

  const name = (index: { row: number; column: number }) => `${rows[index.row]}, ${columns[index.column]}`;
  const [w, h] = [W * FILL, H * FILL];
  return (
    <figure className={cn("@container min-w-0", className)} {...props}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
        <span className={cn("type-small font-medium", hideLabel && "sr-only")}>{label}</span>
        <span aria-hidden="true" className="type-small text-muted-foreground tabular-nums">
          <strong className="type-subheading me-2 text-foreground">
            {format(value(shown.row, shown.column))}
          </strong>
          {!active && "Peak: "}
          {name(shown)}
        </span>
      </figcaption>

      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={cells.length - 1}
        aria-valuenow={shown.row * C + shown.column}
        aria-valuetext={`${name(shown)}: ${format(value(shown.row, shown.column))}`}
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={() => setActive(null)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && setActive(highest)}
        onBlur={() => setActive(null)}
        onKeyDown={press}
        className="mt-2 touch-pan-y rounded-sm px-9 pb-5"
      >
        <div
          ref={plot}
          className="relative mx-auto"
          // A few large tiles would look like furniture.
          style={{ maxWidth: Math.min(640, (R + C) * 46) }}
        >
          <svg
            aria-hidden="true"
            viewBox={`${box.left} ${box.top} ${box.width} ${box.height}`}
            className="blocks block h-auto w-full overflow-visible"
          >
            <path
              className="blocks-floor"
              d={`M0 ${-H - 4}L${C * W + 8} ${C * H - H}L${(C - R) * W} ${(C + R) * H - H + 4}L${-R * W - 8} ${R * H - H}Z`}
            />
            {cells.map((cell) => {
              const share = Math.min(1, Math.max(0, cell.value / top));
              const lit = active !== null && cell.row === active.row && cell.column === active.column;
              // Blocks right in front of the chosen one let it show through.
              const ahead = active
                ? { row: cell.row - active.row, column: cell.column - active.column }
                : { row: -1, column: -1 };
              const front =
                !lit &&
                ahead.row >= 0 &&
                ahead.column >= 0 &&
                ahead.row <= 3 &&
                ahead.column <= 3 &&
                Math.abs(ahead.row - ahead.column) <= 1;
              return (
                <g
                  key={`${rows[cell.row]} ${columns[cell.column]}`}
                  data-cell={cell.row * C + cell.column}
                  data-lit={lit ? "" : undefined}
                  data-over={limit && cell.value > limit.value ? "" : undefined}
                  data-front={front ? "" : undefined}
                  className="blocks-one"
                  transform={`translate(${(cell.column - cell.row) * W} ${(cell.column + cell.row) * H})`}
                  style={
                    {
                      "--share": share,
                      "--high": FLAT + share * (tall - FLAT),
                      "--turn": cell.row + cell.column,
                    } as React.CSSProperties
                  }
                >
                  <rect
                    className="blocks-left"
                    x={-w}
                    y="-1"
                    width={w}
                    height="1"
                    style={{ "--foot": h } as React.CSSProperties}
                  />
                  <rect
                    className="blocks-right"
                    y="-1"
                    width={w}
                    height="1"
                    style={{ "--foot": h } as React.CSSProperties}
                  />
                  <path className="blocks-top" d={`M0 ${-h}L${w} 0L0 ${h}L${-w} 0Z`} />
                </g>
              );
            })}
          </svg>
          <div aria-hidden="true" className="type-caption text-muted-foreground">
            {columns.map((text, column) =>
              column % every ? null : (
                <span
                  key={text}
                  className={cn(
                    "absolute -translate-x-full whitespace-nowrap pe-1.5",
                    active?.column === column && "font-medium text-foreground",
                  )}
                  style={{ left: across((column - R + 0.5) * W - 6), top: down((column + R - 0.5) * H) }}
                >
                  {text}
                </span>
              ),
            )}
            {rows.map((text, row) =>
              row % every ? null : (
                <span
                  key={text}
                  className={cn(
                    "absolute whitespace-nowrap ps-1.5",
                    active?.row === row && "font-medium text-foreground",
                  )}
                  style={{ left: across((C - row - 0.5) * W + 6), top: down((C + row - 0.5) * H) }}
                >
                  {text}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
      {limit && (
        <p className="type-caption flex items-center gap-2 text-muted-foreground">
          <span aria-hidden="true" className="size-2.5 rounded-[2px] bg-destructive" />
          {over} of {cells.length} above {limit.label} {format(limit.value)}
        </p>
      )}

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((text) => (
              <th key={text} scope="col">
                {text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((text, row) => (
            <tr key={text}>
              <th scope="row">{text}</th>
              {columns.map((column, index) => (
                <td key={column}>{format(value(row, index))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
