import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import * as React from "react";
import { expect, waitFor } from "storybook/test";
import {
  Alert,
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
  SiteHeader,
  Switch,
  Term,
  Timeline,
} from "@/components/ui";
import { type Action, act, initial, LIMIT, type Plant, rates, tick } from "./parts/simulation";

type Move = { type: "tick" } | { type: "reset" } | { type: "act"; action: Action };

function reduce(plant: Plant, move: Move): Plant {
  if (move.type === "reset") return initial;
  return move.type === "tick" ? tick(plant) : act(plant, move.action);
}

const clock = (second: number) => `${Math.floor(second / 60)}:${String(second % 60).padStart(2, "0")}`;

/** One window of the alarm panel. It lights up while its condition is true. */
function Lamp({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <li
      className={cn(
        "type-small flex min-h-16 items-center justify-center rounded-[min(var(--surface-radius),0.875rem)] border border-foreground/50 px-3 py-2 text-center font-medium leading-tight transition-colors duration-(--duration-slow)",
        on ? "border-foreground bg-signal text-signal-foreground" : "bg-card/50 text-muted-foreground",
      )}
    >
      {children}
      <span className="sr-only">{on ? ": on" : ": off"}</span>
    </li>
  );
}

function ControlRoom({ speed = 1000 }: { speed?: number }) {
  const [plant, move] = React.useReducer(reduce, initial);
  const [running, setRunning] = React.useState(false);
  const live = running && !plant.outcome;
  const { arriving, leaving } = rates(plant);

  React.useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => move({ type: "tick" }), speed);
    return () => clearInterval(timer);
  }, [live, speed]);

  const act = (action: Action) => () => move({ type: "act", action });
  const first = plant.second - plant.history.length + 1;

  return (
    <div className="min-h-dvh">
      <SiteHeader
        brand="Firedrill"
        currentPath="/drills"
        nav={[
          { label: "Lessons", href: "/lessons" },
          { label: "Drills", href: "/drills" },
        ]}
      />
      <main className="page grid grid-cols-1 gap-6 py-8 sm:py-12">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-160">
            <h1 className="type-display">The queue that only grows</h1>
            <p className="type-lead mt-3 text-muted-foreground">
              A new version went out a moment ago. Now the{" "}
              <Term
                name="worker"
                definition="A program that takes jobs from a queue and does them one by one, such as sending an email or charging a card."
              >
                workers
              </Term>{" "}
              keep dying. Find out why before {(1500).toLocaleString("en")} orders are waiting.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="type-figure sm:min-w-24 sm:text-end" role="timer" aria-label="Time">
              {clock(plant.second)}
            </span>
            {plant.outcome ? (
              <Button size="lg" onClick={() => move({ type: "reset" })}>
                <RotateCcw /> Again
              </Button>
            ) : (
              <Button size="lg" variant={running ? "outline" : "signal"} onClick={() => setRunning(!running)}>
                {running ? <Pause /> : <Play />} {running ? "Pause" : "Start"}
              </Button>
            )}
          </div>
        </header>

        <ul aria-label="Alarms" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <Lamp on={plant.queue >= LIMIT}>Queue above limit</Lamp>
          <Lamp on={leaving < arriving}>Falling behind</Lamp>
          <Lamp on={plant.workers.length < 4}>Workers missing</Lamp>
          <Lamp on={plant.leaking && plant.workers.some((age) => age > 12)}>Memory high</Lamp>
          <Lamp on={plant.paused}>Imports paused</Lamp>
          <Lamp on={plant.starting.length > 0}>Workers starting</Lamp>
        </ul>

        {plant.outcome && (
          <Alert
            tone={plant.outcome === "fixed" ? "success" : "destructive"}
            title={
              plant.outcome === "fixed" ? `Fixed in ${clock(plant.second)}` : "Too many orders were waiting"
            }
          >
            {plant.outcome === "fixed"
              ? "Restarting bought you time, but only the rollback removed the cause. That is the order to do it in: stop the damage first, then look for the reason."
              : "Every restarted worker ran the same broken version, so it died again. Look at what changed right before the trouble started."}
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <Card>
            <CardHeader>
              <CardTitle as="h2">Orders waiting</CardTitle>
              <CardAction>
                <Badge tone={live ? "signal" : "neutral"}>{live ? "Live" : "Stopped"}</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-7">
              <LineChart
                hideLabel
                label="Orders waiting"
                x={plant.history.map((_, index) => {
                  const second = first + index;
                  return second < 0 ? `-${clock(-second)}` : clock(second);
                })}
                series={[{ name: "waiting", values: plant.history }]}
                limit={{ value: LIMIT, label: "Customers notice" }}
                height="14rem"
              />
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <Meter label="Coming in" value={arriving} max={180} format={(value) => `${value} a second`} />
                <Meter
                  label="Getting done"
                  value={leaving}
                  max={180}
                  limit={arriving}
                  danger="below"
                  format={(value) => `${value} a second`}
                />
              </div>
              <div>
                <h3 className="type-label mb-3">Memory of each worker</h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
                  {[0, 1, 2, 3].map((slot) => {
                    const age = plant.workers[slot];
                    const used = age === undefined ? 0 : plant.leaking ? Math.min(100, 14 + age * 5) : 24;
                    return (
                      <Meter
                        key={slot}
                        label={`No. ${slot + 1}`}
                        value={used}
                        limit={85}
                        format={(value) =>
                          age !== undefined
                            ? `${value}%`
                            : slot < plant.workers.length + plant.starting.length
                              ? "Starting"
                              : "Gone"
                        }
                      />
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle as="h2">What you can do</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Button variant="outline" size="lg" disabled={!live} onClick={act("restart")}>
                  <RotateCw /> Restart workers
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  disabled={!live || !plant.leaking}
                  onClick={act("rollback")}
                >
                  <RotateCcw /> Roll back the deploy
                </Button>
                <Switch
                  position="end"
                  className="mt-2"
                  label="Imports"
                  description="Half of the work comes from them."
                  disabled={!live}
                  checked={!plant.paused}
                  onCheckedChange={(on) => move({ type: "act", action: on ? "resume" : "pause" })}
                />
              </CardContent>
            </Card>
            <Card className="flex-1">
              <CardHeader>
                <CardTitle as="h2">Log</CardTitle>
              </CardHeader>
              <CardContent>
                <Timeline
                  aria-live="polite"
                  items={plant.log.slice(0, 7).map((entry) => ({ ...entry, time: clock(entry.second) }))}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

const meta = {
  title: "Examples/Control room",
  component: ControlRoom,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", theme: "enamel" },
  args: { speed: 1000 },
} satisfies Meta<typeof ControlRoom>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Press Start. The incident is simulated, and it can be lost. */
export const Page: Story = { name: "Control room" };

/** The same drill, played from start to end. */
export const Solved: Story = {
  args: { speed: 40 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Start" }));
    await waitFor(() => expect(canvas.getByText(/ran out of memory/)).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Roll back the deploy" }));
    await waitFor(() => expect(canvas.getByText(/^Fixed in/)).toBeVisible(), { timeout: 8000 });
    await userEvent.click(canvas.getByRole("button", { name: "Again" }));
    await expect(canvas.getByRole("timer")).toHaveTextContent("0:00");
  },
};
