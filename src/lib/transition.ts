import { flushSync } from "react-dom";

/**
 * Changes the page with a transition between before and after. An element with the same
 * `view-transition-name` on both sides moves from one place to the other.
 *
 * ```tsx
 * <Button onClick={() => withTransition(() => setOpen(true))}>Open</Button>
 * ```
 *
 * **Use** when something becomes something else: a card opens into a page, a list changes order.
 */
export function withTransition(update: () => void) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return update();
  document.startViewTransition(() => flushSync(update));
}
