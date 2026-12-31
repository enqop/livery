import { RotateCcw, RotateCw } from "lucide-react";
import * as React from "react";
import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
  cn,
  LineChart,
  Meter,
  Timeline,
} from "@/components/ui";

const minutes = Array.from({ length: 19 }, (_, index) => `02:${String(41 + index).padStart(2, "0")}`);
const latency = [
  204, 212, 198, 207, 215, 203, 209, 201, 214, 208, 236, 310, 452, 640, 810, 930, 700, 380, 226,
];

/** A closed incident, as the console shows it afterwards. */
export function IncidentPreview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payments were slow</CardTitle>
        <CardAction>
          <Badge tone="success" dot>
            Closed
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <LineChart
          label="Response time in ms"
          x={minutes}
          series={[{ name: "p95", values: latency }]}
          limit={{ value: 500, label: "Objective" }}
          events={[{ at: 9, label: "Deploy 8f2c1a" }]}
          height="9.5rem"
        />
        <Timeline
          items={[
            { time: "02:57", tone: "success", title: "Back to normal after the rollback" },
            { time: "02:54", title: "Inés took the incident" },
            { time: "02:53", tone: "destructive", title: "Response time passed the objective" },
          ]}
        />
      </CardContent>
    </Card>
  );
}

const alarms = ["Queue above limit", "Workers missing", "Memory high", "Falling behind"];

/** A drill with one right answer and one that only looks right. */
export function DrillPreview() {
  const [state, setState] = React.useState<"alarm" | "restarted" | "fixed">("alarm");
  const lit = { alarm: 4, restarted: 1, fixed: 0 }[state];
  React.useEffect(() => {
    if (state !== "restarted") return;
    const timer = setTimeout(() => setState("alarm"), 2200);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Drill 7: the queue that only grows</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <ul aria-label="Alarms" className="grid grid-cols-2 gap-2">
          {alarms.map((alarm, index) => (
            <li
              key={alarm}
              className={cn(
                "type-small flex min-h-16 items-center justify-center rounded-[min(var(--surface-radius),0.875rem)] border border-foreground/50 px-3 text-center font-medium transition-colors duration-(--duration-slow)",
                index < lit
                  ? "border-foreground bg-signal text-signal-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {alarm}
              <span className="sr-only">{index < lit ? ": on" : ": off"}</span>
            </li>
          ))}
        </ul>
        <Meter
          label="Orders waiting"
          value={{ alarm: 1240, restarted: 720, fixed: 90 }[state]}
          max={1500}
          limit={600}
          format={(value) => value.toLocaleString("en")}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" disabled={state === "fixed"} onClick={() => setState("restarted")}>
            <RotateCw /> Restart the workers
          </Button>
          <Button variant="outline" disabled={state === "fixed"} onClick={() => setState("fixed")}>
            <RotateCcw /> Roll back the deploy
          </Button>
        </div>
        <p aria-live="polite" className="type-small min-h-[3lh] text-muted-foreground">
          {
            {
              alarm: "A new version went out a minute ago. What do you do first?",
              restarted: "That buys a few seconds. The new version still has the same fault.",
              fixed: "Right. The deploy was the cause, so taking it back is what ends the incident.",
            }[state]
          }
        </p>
      </CardContent>
    </Card>
  );
}
