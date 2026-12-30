import type * as React from "react";

// livery-allow raw-color: pictures keep their colours in every theme
// biome-ignore format: one line, so the note above counts for all of it
const inks = { dunes: ["#f6c79a", "#d9713c", "#8a3b22", "#4a1d1b"], tide: ["#bfe3e0", "#4d9da3", "#1d5c68", "#0b2d3a"], orchard: ["#eef0c8", "#a9bf5a", "#4f7a3a", "#1f3d28"], dusk: ["#f7b7a3", "#b85c8e", "#5a3576", "#241a44"], snow: ["#f3f6fa", "#b7c9dd", "#6b86a8", "#2b3f5e"], signal: ["#ffe08a", "#ff9d3c", "#e0452c", "#5b1220"], night: ["#7d8cff", "#3d43b8", "#1d1c63", "#0c0b2a"] } as const;

export type CoverName = keyof typeof inks;

const shapes: Record<CoverName, React.ReactNode> = {
  dunes: (
    <>
      <circle cx="205" cy="92" r="30" fill="var(--a)" />
      <path d="M0 190C70 130 130 150 170 185s90 20 130-15v130H0Z" fill="var(--c)" />
      <path d="M0 240c60-50 110-30 160 0s90 10 140-25v85H0Z" fill="var(--d)" />
    </>
  ),
  tide: [0, 1, 2, 3, 4, 5].map((n) => (
    <path
      key={n}
      d={`M0 ${120 + n * 30}q37-26 75 0t75 0 75 0 75 0V300H0Z`}
      fill={n % 2 ? "var(--d)" : "var(--c)"}
      opacity={0.35 + n * 0.1}
    />
  )),
  orchard: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
    <circle
      key={n}
      cx={50 + (n % 3) * 100}
      cy={60 + Math.floor(n / 3) * 92}
      r={n % 2 ? 26 : 40}
      fill={n % 3 === 1 ? "var(--a)" : n % 2 ? "var(--d)" : "var(--c)"}
    />
  )),
  dusk: (
    <>
      <circle cx="150" cy="170" r="86" fill="var(--a)" />
      {[0, 1, 2, 3, 4].map((n) => (
        <rect key={n} y={170 + n * 20} width="300" height={5 + n * 3} fill="var(--c)" />
      ))}
      <path d="M0 268h300v32H0Z" fill="var(--d)" />
    </>
  ),
  snow: (
    <>
      <path d="M-20 300 95 96l70 120 42-62 113 146Z" fill="var(--c)" />
      <path d="m95 96 36 62-22-8-16 16-20-12-14 10Zm112 58 26 34-18-4-12 10-14-20Z" fill="var(--a)" />
      <path d="M0 262q80-26 150 4t150-8v42H0Z" fill="var(--d)" />
    </>
  ),
  signal: [0, 1, 2, 3, 4].map((n) => (
    <circle key={n} cx="150" cy="150" r={132 - n * 26} fill={n % 2 ? "var(--a)" : "var(--d)"} opacity={0.9} />
  )),
  night: (
    <>
      <path d="M172 62a78 78 0 1 0 62 126A92 92 0 0 1 172 62Z" fill="var(--a)" />
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <rect
          key={n}
          x={n * 44}
          y={210 + ((n * 37) % 50)}
          width="38"
          height="120"
          fill={n % 2 ? "var(--d)" : "var(--c)"}
        />
      ))}
    </>
  ),
};

/** A small poster, drawn, so that stories can show pictures without loading them. */
export function Cover({ name, className }: { name: CoverName; className?: string }) {
  const [a, b, c, d] = inks[name];
  const vars = { "--a": a, "--b": b, "--c": c, "--d": d } as React.CSSProperties;
  return (
    <svg
      viewBox="0 0 300 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
      style={vars}
    >
      <defs>
        <linearGradient id={`cover-${name}`} x2="0.3" y2="1">
          <stop stopColor={b} />
          <stop offset="1" stopColor={a} />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#cover-${name})`} />
      {shapes[name]}
    </svg>
  );
}
