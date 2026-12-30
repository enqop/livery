// livery-allow raw-color: a picture keeps its colours in every theme
// biome-ignore format: one line, so the note above counts for all of it
const paint = ["#5fa9c4", "#f3d9b8", "#f0a070", "#e9b48c", "#4f9a97", "#123f43", "#fff4dc", "#7fa6a6", "#3f7772", "#2b5c56", "#1d4a42", "#0f2f2a"];

/** A drawn coast at dusk, so an example can show a picture without loading one. */
export function Coast({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="coast-sky" x2="0" y2="1">
          <stop stopColor={paint[0]} />
          <stop offset="0.6" stopColor={paint[1]} />
          <stop offset="1" stopColor={paint[2]} />
        </linearGradient>
        <linearGradient id="coast-sea" x2="0" y2="1">
          <stop stopColor={paint[3]} />
          <stop offset="0.35" stopColor={paint[4]} />
          <stop offset="1" stopColor={paint[5]} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#coast-sky)" />
      <circle cx="430" cy="178" r="34" fill={paint[6]} />
      <path d="M0 176 70 140l54 22 80-62 72 58 66-26 88 62v60H0Z" fill={paint[7]} />
      <path d="M0 214 96 168l70 30 84-40 110 52H0Z" fill={paint[8]} />
      <rect y="208" width="640" height="192" fill="url(#coast-sea)" />
      <path
        d="M392 222h78m-104 16h122m-92 18h70m-108 20h136m-90 24h64"
        stroke={paint[6]}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path d="M640 170c-60 6-92 34-120 38h120Z" fill={paint[9]} />
      <path d="M0 262c90-22 150 6 214 46 50 32 96 50 150 92H0Z" fill={paint[10]} />
      <path d="M0 306c70-12 118 12 160 44 26 20 42 36 58 50H0Z" fill={paint[11]} />
      <path d="m64 300 16-54 16 54Zm34 12 13-44 13 44Z" fill={paint[11]} />
      <path d="m250 268 8-34 22 30Zm-10 6h48l-8 12h-32Z" fill={paint[6]} />
    </svg>
  );
}
