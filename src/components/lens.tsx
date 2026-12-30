"use client";

import * as React from "react";
import { cn } from "../lib/cn.js";

export interface LensProps {
  /** Where it lies at first, as two parts of the space around it from 0 to 1. @default { x: 0.6, y: 0.6 } */
  at?: { x: number; y: number };
  /** Its width and height in pixels. @default 132 */
  size?: number;
  className?: string;
}

/** Which way each pixel bends the picture: red says how far sideways, blue how far up or down. */
function bend(size: number) {
  const edge = size * 0.16;
  const inside = size - edge * 2;
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="${size}" height="${size}"/><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="url(#x)"/><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="url(#y)" style="mix-blend-mode:screen"/><circle cx="${size / 2}" cy="${size / 2}" r="${inside / 2}" fill="#800080" style="filter:blur(${edge * 0.55}px)"/></svg>`,
  )}`;
}

/**
 * A drop of glass that can be moved over a picture. It bends what is behind it, in browsers that
 * can, and is clear glass in the others.
 *
 * **Use** once, over a picture that is there to be looked at. Its parent has to be `relative`.
 *
 * **Avoid** it over text people have to read. It is an ornament and does nothing.
 */
export function Lens({ at = { x: 0.6, y: 0.6 }, size = 132, className }: LensProps) {
  const id = React.useId().replace(/[^\w-]/g, "");
  const [place, setPlace] = React.useState(at);
  const [held, setHeld] = React.useState(false);
  const [given, setGiven] = React.useState(at);
  // The place can also be changed from outside. Then it glides there.
  if (given.x !== at.x || given.y !== at.y) {
    setGiven(at);
    setPlace(at);
  }
  const grip = React.useRef({ x: 0, y: 0 });

  return (
    <div
      aria-hidden="true"
      data-held={held ? "" : undefined}
      className={cn("lens", className)}
      style={{
        width: size,
        height: size,
        left: `calc(${place.x * 100}% - ${place.x * size}px)`,
        top: `calc(${place.y * 100}% - ${place.y * size}px)`,
        backdropFilter: `url(#${id}) saturate(1.15)`,
      }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        const box = event.currentTarget.getBoundingClientRect();
        grip.current = { x: event.clientX - box.left, y: event.clientY - box.top };
        setHeld(true);
      }}
      onPointerMove={(event) => {
        const around = event.currentTarget.offsetParent?.getBoundingClientRect();
        if (!held || !around) return;
        const part = (value: number, room: number) =>
          Math.min(1, Math.max(0, value / Math.max(1, room - size)));
        setPlace({
          x: part(event.clientX - around.left - grip.current.x, around.width),
          y: part(event.clientY - around.top - grip.current.y, around.height),
        });
      }}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
    >
      <svg className="absolute size-0" aria-hidden="true">
        <filter
          id={id}
          x="0"
          y="0"
          width={size}
          height={size}
          filterUnits="userSpaceOnUse"
          primitiveUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage href={bend(size)} x="0" y="0" width={size} height={size} result="map" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale={size * -0.5}
            xChannelSelector="R"
            yChannelSelector="B"
          />
        </filter>
      </svg>
    </div>
  );
}
