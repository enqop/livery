"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";

export interface CarouselItem {
  id: string;
  /** Shown under the cards while this one is in the middle. */
  title: string;
  description?: React.ReactNode;
  /** A picture or a drawing. It fills the card and is decoration: say what matters in the title. */
  media: React.ReactNode;
  /** One button or link, shown with the title. */
  action?: React.ReactNode;
}

export interface CarouselProps {
  /** What the cards are: "Selected work". Read by screen readers. */
  label: string;
  /** Five to twelve work best. */
  items: readonly CarouselItem[];
  /** `spotlight` is a flat row, `arc` lays the cards on a hill, `ring` stands them in a circle. @default "spotlight" */
  layout?: "spotlight" | "arc" | "ring";
  /** The `id` of the card in the middle, when you control it. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
}

const around = (n: number, count: number) => ((n % count) + count) % count;

/**
 * Cards with one in the middle. Drag them, press one at the side, or use the arrow keys.
 *
 * **Use** for a small set of pictures people enjoy going through: work, places, covers.
 *
 * **Avoid** it to hide things people need. They see one at a time and many never move it: use a
 * grid of `Card` for those. It never moves by itself.
 */
export function Carousel({
  label,
  items,
  layout = "spotlight",
  value,
  defaultValue,
  onValueChange,
  className,
}: CarouselProps) {
  const count = items.length;
  const find = (id?: string) =>
    Math.max(
      0,
      items.findIndex((item) => item.id === id),
    );
  // Counts on without an end, so the ring turns the short way past the last card.
  const [at, setAt] = React.useState(() => find(value ?? defaultValue));
  const [held, setHeld] = React.useState(false);
  const drag = React.useRef({ x: 0, at: 0, moved: false, speed: 0, last: 0, time: 0 });

  const short = (index: number, from: number) => around(index - from + count / 2, count) - count / 2;
  const chosen = around(Math.round(at), count);
  const [given, setGiven] = React.useState(value);
  if (value !== given) {
    setGiven(value);
    if (value !== undefined && find(value) !== chosen) setAt((now) => now + short(find(value), now));
  }
  const settle = (next: number) => {
    const whole = Math.round(next);
    setAt(whole);
    const item = items[around(whole, count)];
    if (item && item.id !== (value ?? items[around(Math.round(drag.current.at), count)]?.id))
      onValueChange?.(item.id);
    drag.current.at = whole;
  };
  const step = (by: number) => {
    drag.current.at = Math.round(at);
    settle(Math.round(at) + by);
  };

  const current = items[chosen];
  if (!current) return null;
  const reach = Math.min(3, Math.floor((count - 2) / 2));
  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      data-layout={layout}
      data-held={held ? "" : undefined}
      className={cn("carousel w-full min-w-0", className)}
      onKeyDown={(event) => {
        const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (!by) return;
        event.preventDefault();
        step(by);
      }}
    >
      <div
        aria-hidden="true"
        className="carousel-stage"
        style={{ "--count": count, "--at": at } as React.CSSProperties}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            x: event.clientX,
            at,
            moved: false,
            speed: 0,
            last: event.clientX,
            time: event.timeStamp,
          };
          setHeld(true);
        }}
        onPointerMove={(event) => {
          if (!held) return;
          const now = drag.current;
          const card = event.currentTarget.querySelector<HTMLElement>(".carousel-card")?.offsetWidth || 200;
          if (Math.abs(event.clientX - now.x) > 4) now.moved = true;
          now.speed = (event.clientX - now.last) / card / Math.max(1, event.timeStamp - now.time);
          now.last = event.clientX;
          now.time = event.timeStamp;
          setAt(now.at - (event.clientX - now.x) / card);
        }}
        onPointerUp={(event) => {
          if (!held) return;
          setHeld(false);
          if (drag.current.moved) {
            // A quick pull goes on for a card or two.
            const speed = event.timeStamp - drag.current.time < 60 ? drag.current.speed : 0;
            settle(at - Math.max(-2, Math.min(2, speed * 160)));
            return;
          }
          const under = document
            .elementsFromPoint(event.clientX, event.clientY)
            .find((one) => one.matches(".carousel-card") && event.currentTarget.contains(one));
          const index = (under as HTMLElement | undefined)?.dataset.index;
          settle(index === undefined ? at : at + short(Number(index), at));
        }}
        onPointerCancel={() => {
          setHeld(false);
          settle(at);
        }}
      >
        <div className="carousel-turn">
          {items.map((item, index) => {
            const from = short(index, at);
            const far = Math.abs(from);
            return (
              <div
                key={item.id}
                data-index={index}
                className="carousel-card"
                style={
                  {
                    "--index": index,
                    "--from": from,
                    "--side": Math.max(-1, Math.min(1, from)),
                    "--near": Math.max(0, 1 - far),
                    "--front": (1 + Math.cos((from / count) * 2 * Math.PI)) / 2,
                    ...(layout !== "ring" && {
                      zIndex: 20 - Math.round(far * 2),
                      opacity: Math.max(0, Math.min(1, reach + 1 - far)),
                    }),
                  } as React.CSSProperties
                }
              >
                {item.media}
              </div>
            );
          })}
        </div>
      </div>

      <div className="carousel-words">
        <div className="flex w-full items-center justify-center gap-2">
          <IconButton
            label="Previous"
            icon={<ChevronLeft />}
            variant="ghost"
            tooltip={false}
            onClick={() => step(-1)}
          />
          <div aria-live="polite" className="min-w-0 max-w-[26ch] flex-1 text-center">
            <p key={current.id} className="type-heading enter">
              {current.title}
            </p>
          </div>
          <IconButton
            label="Next"
            icon={<ChevronRight />}
            variant="ghost"
            tooltip={false}
            onClick={() => step(1)}
          />
        </div>
        {current.description && (
          <p key={current.id} className="enter max-w-[40ch] text-balance text-center text-muted-foreground">
            {current.description}
          </p>
        )}
        {current.action}
        <ul aria-label={`Choose from ${label}`} className="flex flex-wrap justify-center">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-label={item.title}
                aria-current={index === chosen ? "true" : undefined}
                onClick={() => step(short(index, Math.round(at)))}
                className="group/dot flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-foreground/50 transition-[width,background-color] duration-(--duration-slow) ease-(--ease-settle) group-hover/dot:bg-foreground group-aria-[current]/dot:w-5 group-aria-[current]/dot:bg-signal" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
