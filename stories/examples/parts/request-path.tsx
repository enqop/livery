import { Laptop, Server, Store } from "lucide-react";
import * as React from "react";
import { Button, cn, ToggleGroup } from "@/components/ui";

const stops = [
  { name: "Reader", place: "Lisbon", icon: <Laptop /> },
  { name: "Edge", place: "Madrid", icon: <Store /> },
  { name: "Your server", place: "Virginia", icon: <Server /> },
];

/** The stops a request makes, and how long each hop takes in ms. */
const routes = {
  first: [
    { to: 1, ms: 9 },
    { to: 2, ms: 88 },
    { to: 1, ms: 88 },
    { to: 0, ms: 9 },
  ],
  second: [
    { to: 1, ms: 9 },
    { to: 0, ms: 9 },
  ],
};

/** A request on its way. Ten times slower than in real life, so it can be watched. */
export function RequestPath({ className }: { className?: string }) {
  const [visit, setVisit] = React.useState<keyof typeof routes>("first");
  const [hop, setHop] = React.useState<number | null>(null);
  const route = routes[visit];
  const step = hop === null ? undefined : route[hop];
  const running = step !== undefined;
  const total = route.reduce((sum, { ms }) => sum + ms, 0);
  const done = hop !== null && !running;
  /** The stop it has just left. */
  const from = hop ? route[hop - 1]?.to : 0;

  React.useEffect(() => {
    if (!step) return;
    const timer = setTimeout(() => setHop((at) => (at ?? 0) + 1), step.ms * 10);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <div className={cn("surface flex flex-col gap-7 p-5 sm:p-7", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          label="Visit"
          value={visit}
          onValueChange={(next) => {
            setVisit(next as keyof typeof routes);
            setHop(null);
          }}
          items={[
            { value: "first", label: "First visit" },
            { value: "second", label: "Second visit" },
          ]}
        />
        <Button variant="signal" disabled={running} focusableWhenDisabled onClick={() => setHop(0)}>
          {done ? "Send it again" : "Send a request"}
        </Button>
      </div>

      <div className="relative grid grid-cols-3">
        <span className="absolute inset-x-[16.66%] top-6 h-0.5 -translate-y-1/2 bg-input/60" />
        <span
          className="absolute top-6 size-5 -translate-1/2 rounded-full border-2 border-foreground bg-signal ease-in-out"
          style={{
            left: `${16.66 + (step?.to ?? 0) * 33.33}%`,
            transition: running ? `left ${step.ms * 10}ms` : undefined,
            visibility: running ? undefined : "hidden",
          }}
        />
        {stops.map((stop, index) => (
          <div key={stop.name} className="flex flex-col items-center text-center">
            <span
              className={cn(
                "relative flex size-12 items-center justify-center rounded-field border border-input bg-card transition-colors [&_svg]:size-5",
                (running ? from === index : done && index === 0) &&
                  "border-foreground bg-signal text-signal-foreground",
                index === 2 && visit === "second" && "border-dashed text-muted-foreground",
              )}
            >
              {stop.icon}
            </span>
            <span className="type-label mt-2.5">{stop.name}</span>
            <span className="type-caption text-muted-foreground">{stop.place}</span>
          </div>
        ))}
      </div>

      <p aria-live="polite" className="type-small min-h-10 text-center text-muted-foreground">
        {done ? (
          <>
            <strong className="text-foreground">{total} ms.</strong>{" "}
            {visit === "first"
              ? "The edge had no copy, so it asked your server and kept what it got."
              : "The edge still had the copy. Your server never heard about it."}
          </>
        ) : running ? (
          "On its way"
        ) : (
          "Send the first request, then try the second visit."
        )}
      </p>
    </div>
  );
}
