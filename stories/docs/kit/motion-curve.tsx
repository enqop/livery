import { Play } from "lucide-react";
import * as React from "react";
import { cn } from "@/components/ui";

const STEPS = 72;

/** Any easing, `linear()` with fifty stops too, as numbers: the browser does the reading. */
function sample(easing: string) {
  const effect = new KeyframeEffect(null, null, { duration: 1000, easing, fill: "both" });
  const animation = new Animation(effect);
  return Array.from({ length: STEPS + 1 }, (_, step) => {
    animation.currentTime = (step / STEPS) * 1000;
    return effect.getComputedTiming().progress ?? 0;
  });
}

/** How things settle in the current theme: the curve, and a ball that takes it. */
export function MotionCurve({ look, className }: { look: string; className?: string }) {
  const [curve, setCurve] = React.useState<number[]>([]);
  const across = React.useRef<HTMLSpanElement>(null);
  const up = React.useRef<HTMLSpanElement>(null);

  const play = React.useCallback(() => {
    const style = getComputedStyle(document.documentElement);
    const easing = style.getPropertyValue("--ease-settle").trim();
    setCurve(sample(easing));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Three times slower than in the interface, so it can be seen.
    const duration = Number.parseFloat(style.getPropertyValue("--duration-slow")) * 3;
    across.current?.animate([{ translate: "0 0" }, { translate: "100% 0" }], { duration });
    up.current?.animate([{ translate: "0 0" }, { translate: "0 -50%" }], { duration, easing });
  }, []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new look has a new curve.
  React.useEffect(play, [look]);

  const path = curve
    .map((y, step) => `${step ? "L" : "M"}${((step / STEPS) * 100).toFixed(2)} ${(75 - y * 50).toFixed(2)}`)
    .join("");
  return (
    // livery-allow native-control: the whole drawing is the button
    <button
      type="button"
      aria-label="Play the motion of this theme"
      onClick={play}
      className={cn("group/curve relative block size-full cursor-pointer rounded-sm px-4", className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle,var(--border-control)_0.75px,transparent_1px)] bg-size-[1rem_1rem] opacity-45"
      />
      <span className="relative block size-full">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible stroke-foreground"
        >
          <path d="M0 75h100M0 25h100" className="stroke-foreground/20" vectorEffect="non-scaling-stroke" />
          <path
            d={path}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span ref={across} className="absolute inset-0" style={{ translate: "100% 0" }}>
          <span ref={up} className="absolute inset-0" style={{ translate: "0 -50%" }}>
            <span className="grip absolute top-3/4 left-0 block size-6 -translate-1/2 rounded-full" />
          </span>
        </span>
      </span>
      <Play
        aria-hidden="true"
        className="absolute end-1 bottom-1 size-4 fill-current text-muted-foreground transition-colors group-hover/curve:text-foreground"
      />
    </button>
  );
}
