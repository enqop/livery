import type * as React from "react";
import { cn } from "../lib/cn.js";

export interface LogoProps extends React.ComponentProps<"svg"> {
  /** Read by screen readers. Pass `null` when the name stands beside it. @default "Enqop" */
  label?: string | null;
}

function named(label: string | null) {
  return label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
}

/**
 * The Enqop mark: what is left of "qop" when only the stems of q and p stay, holding the o.
 *
 * **Use** for the favicon, avatars and small places. It takes the colour of the text around it;
 * the o is always the signal colour.
 */
export function EnqopMark({ label = "Enqop", className, ...props }: LogoProps) {
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: named with aria-label, or hidden
    <svg
      viewBox="4 5 40 38"
      fill="none"
      className={cn("size-6 shrink-0", className)}
      {...named(label)}
      {...props}
    >
      <path d="M5 6h6.5v36H5zM36.5 6H43v36h-6.5z" fill="currentColor" />
      <circle cx="24" cy="18" r="12" fill="var(--signal)" />
    </svg>
  );
}

/**
 * The Enqop name, drawn. The o is filled with the signal colour.
 *
 * **Use** in the header of Enqop's own site and in the footer of its products.
 */
export function EnqopWordmark({ label = "Enqop", className, ...props }: LogoProps) {
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: named with aria-label, or hidden
    <svg
      viewBox="0 12 316 87"
      fill="currentColor"
      className={cn("h-7 w-auto shrink-0", className)}
      {...named(label)}
      {...props}
    >
      <rect x="197" y="22" width="46" height="46" rx="19" fill="var(--signal)" />
      <path d="M32.4 75.5V65.4Q25.8 65.4 22 61.1Q18.1 56.9 18.1 45.3Q18.1 33.4 22 29.4Q25.9 25.3 32.2 25.3Q38.6 25.3 42.1 29Q44.9 32.3 45.4 40.5H16.6V50H61Q61.3 47.9 61.3 45.3Q61.3 31.1 54.9 23.1Q48.5 15.1 32.1 15.1Q16.3 15.1 9.6 23Q2.9 30.9 2.9 45.3Q2.9 59.3 9.5 67.4Q16.1 75.5 32.4 75.5ZM32.4 65.4V75.5Q41.1 75.5 46.3 73.8Q51.4 72 55 68.3Q58.5 64.6 59.6 58.7L45.5 54.8Q44.5 58.1 43 60.7Q41.5 63.2 38.9 64.3Q36.3 65.4 32.4 65.4Z M67.6 75H83.2V26L79.7 15.7H67.6ZM105.9 75H121.6V43Q121.6 30.4 117.2 22.8Q112.8 15.2 101.6 15.2Q89.8 15.2 82.5 22.6Q75.1 30.1 75.1 37.8L82.7 41.5Q82.7 34.6 86.5 30.3Q90.3 26 95.7 26Q100.9 26 103.4 29.6Q105.9 33.3 105.9 43.2Z M168.9 97.2H184.6V15.7H172.4L168.9 26.1ZM150.4 75.4Q160.8 75.4 168.4 70.5Q176 65.6 176 59.7L169.1 52.6Q169.1 57.6 165.2 61.1Q161.2 64.6 155.8 64.6Q150 64.6 146.8 60.7Q143.6 56.8 143.6 45.3Q143.6 33.8 146.8 29.9Q150 26 155.8 26Q161.2 26 165.2 29.5Q169.1 33 169.1 37.9L176 30.9Q176 25.1 168.4 20.1Q160.8 15.2 150.4 15.2Q138.5 15.2 133.1 23.1Q127.7 31 127.7 45.2Q127.7 59.5 133.1 67.4Q138.5 75.4 150.4 75.4Z M220.2 75.4Q236.1 75.4 242.9 67.7Q249.7 59.9 249.7 45.1Q249.7 30.4 242.9 22.7Q236.1 15.1 220.2 15.1Q204.5 15.1 197.6 22.7Q190.8 30.4 190.8 45.1Q190.8 59.9 197.6 67.7Q204.5 75.4 220.2 75.4ZM220.2 64.8Q214.2 64.8 210.4 60.9Q206.5 57 206.5 45.2Q206.5 33.4 210.4 29.6Q214.2 25.7 220.2 25.7Q226.3 25.7 230.1 29.6Q234 33.4 234 45.2Q234 57 230.1 60.9Q226.3 64.8 220.2 64.8Z M255.7 97.2H271.4V25.2L267.9 15.7H255.7ZM290.2 75.4Q302 75.4 307.4 67.4Q312.8 59.4 312.8 45.2Q312.8 31 307.4 23.1Q302 15.2 290.2 15.2Q279.8 15.2 272.1 20.1Q264.5 25.1 264.5 30.9L271.4 37.9Q271.4 33 275.4 29.5Q279.4 26 284.8 26Q290.6 26 293.8 30Q296.9 33.9 296.9 45.3Q296.9 56.8 293.8 60.7Q290.6 64.6 284.8 64.6Q279.4 64.6 275.4 61.2Q271.4 57.7 271.4 52.6L264.5 59.7Q264.5 65.6 272.1 70.5Q279.8 75.4 290.2 75.4Z" />
    </svg>
  );
}
