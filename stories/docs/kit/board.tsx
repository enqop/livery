import {
  ActionButton,
  Button,
  Card,
  Checkbox,
  cn,
  Dial,
  Dock,
  IconButton,
  Lens,
  LikeButton,
  RollingNumber,
  Scrubber,
  Slider,
  type SortableItem,
  SortableList,
  Switch,
  ToggleGroup,
} from "@enqop/ui";
import {
  ArrowUpRight,
  Compass,
  House,
  Library,
  NotebookPen,
  Pause,
  Play,
  Search,
  Send as SendIcon,
  Sprout,
  UserRound,
  Waves,
} from "lucide-react";
import * as React from "react";
import { Coast } from "../../examples/parts/coast";
import { MotionCurve } from "./motion-curve";
import { pageFor } from "./pages";

interface TileProps extends React.ComponentProps<"section"> {
  /** What it is made of, and the pages about it. */
  names: readonly (readonly [name: string, file: string])[];
  /** Lies on top of the content, for tiles that are filled to the edge. */
  over?: boolean;
}

export function Tile({ names, over, className, children, ...props }: TileProps) {
  return (
    <Card className={cn("min-h-72 min-w-0", className)} {...(props as React.ComponentProps<"div">)}>
      <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
      <p
        className={cn(
          "flex flex-wrap gap-x-3 px-5 pb-4",
          over && "pointer-events-none absolute inset-x-0 bottom-0 *:pointer-events-auto",
        )}
      >
        {names.map(([name, file]) => (
          <a
            key={name}
            href={pageFor(file)}
            target="_top"
            className={cn(
              "type-caption group/name inline-flex items-center gap-0.5 text-muted-foreground hover:text-foreground",
              over && "surface -ms-1 rounded-control px-2.5 py-1 text-foreground",
            )}
          >
            {name}
            <ArrowUpRight className="size-3 transition-transform group-hover/name:translate-x-0.5 group-hover/name:-translate-y-0.5" />
          </a>
        ))}
      </p>
    </Card>
  );
}

const levels = Array.from({ length: 48 }, (_, i) =>
  Math.abs(Math.sin(i * 0.37) * 0.5 + Math.sin(i * 1.9) * 0.32 + Math.sin(i * 0.11) * 0.18),
);
const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

function Player() {
  const [playing, setPlaying] = React.useState(false);
  const [at, setAt] = React.useState(64);
  React.useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setAt((now) => (now >= 192 ? 0 : now + 1)), 1000);
    return () => clearInterval(timer);
  }, [playing]);
  return (
    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
      <div className="flex items-center gap-5">
        <span
          aria-hidden="true"
          className="relative size-24 shrink-0 animate-[spin_7s_linear_infinite] rounded-full bg-[repeating-radial-gradient(circle,oklch(0.24_0.02_165)_0_2px,oklch(0.31_0.02_165)_2px_3px)] shadow-overlay [corner-shape:round]"
          style={{ animationPlayState: playing ? "running" : "paused" }}
        >
          <span className="absolute inset-7 rounded-full bg-grip [corner-shape:round]" />
          <span className="absolute inset-[2.75rem] rounded-full bg-background [corner-shape:round]" />
          <span className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_8%,oklch(1_0_0/0.16)_14%,transparent_20%_58%,oklch(1_0_0/0.16)_64%,transparent_70%)] [corner-shape:round]" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="type-heading truncate">Rain on Pier Nine</h2>
          <p className="mt-0.5 truncate text-muted-foreground">Studio Norte</p>
        </div>
        <LikeButton label="Like Rain on Pier Nine" />
      </div>
      <div className="flex items-center gap-5">
        <IconButton
          label={playing ? "Pause" : "Play"}
          icon={playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
          variant="default"
          className="size-12 rounded-full"
          onClick={() => setPlaying((on) => !on)}
        />
        <Scrubber
          label="Position in the song"
          value={at}
          onValueChange={setAt}
          max={192}
          levels={levels}
          format={clock}
        />
        <span className="type-caption w-8 shrink-0 text-end text-muted-foreground">{clock(at)}</span>
      </div>
    </div>
  );
}

const morning: SortableItem[] = [
  { id: "swim", label: "Swim before the ferry", icon: <Waves />, note: "7:10" },
  { id: "write", label: "Write the hard part", icon: <NotebookPen />, note: "9:00" },
  { id: "plants", label: "Water the seedlings", icon: <Sprout />, note: "11:30" },
  { id: "walk", label: "Walk without a map", icon: <Compass />, note: "13:00" },
];

const places = [
  { label: "Home", href: "/", icon: <House /> },
  { label: "Library", href: "/library", icon: <Library /> },
  { label: "Search", href: "/search", icon: <Search /> },
  { label: "Profile", href: "/profile", icon: <UserRound /> },
];

function Rooms() {
  const [path, setPath] = React.useState("/library");
  const [light, setLight] = React.useState(64);
  const [quiet, setQuiet] = React.useState(true);
  return (
    <div className="flex flex-1 flex-col items-center justify-between gap-7 p-6">
      <Dock
        label="Example"
        items={places}
        currentPath={path}
        onNavigate={(href, event) => {
          event.preventDefault();
          setPath(href);
        }}
      />
      <Slider
        label="Reading light"
        value={quiet ? light : Math.max(light, 80)}
        onValueChange={(value) => {
          setLight(value);
          if (value > 80) setQuiet(false);
        }}
        format={(value) => `${value}%`}
        className="w-full"
      />
      <div className="w-full">
        <Switch label="Quiet hours" checked={quiet} onCheckedChange={setQuiet} />
      </div>
    </div>
  );
}

function Price() {
  const [every, setEvery] = React.useState("year");
  const [seats, setSeats] = React.useState(5);
  return (
    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
      <ToggleGroup
        label="Pay every"
        value={every}
        onValueChange={setEvery}
        items={[
          { value: "month", label: "Monthly" },
          { value: "year", label: "Yearly" },
        ]}
      />
      <div>
        <p className="type-display flex items-baseline">
          <RollingNumber value={`$${(every === "year" ? 9 : 12) * seats}`} />
        </p>
        <p className="mt-1.5 text-muted-foreground">
          a month for {seats} {seats === 1 ? "person" : "people"}
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setSeats((n) => Math.max(1, n - 1))} disabled={seats < 2}>
          One less
        </Button>
        <Button onClick={() => setSeats((n) => Math.min(99, n + 1))}>Add a seat</Button>
      </div>
    </div>
  );
}

function Send() {
  const [works, setWorks] = React.useState(true);
  return (
    <div className="flex flex-1 flex-col justify-between gap-6 p-6">
      <div>
        <h2 className="type-heading">Ready to send?</h2>
        <p className="mt-1.5 text-muted-foreground">The button tells you how it went.</p>
      </div>
      <Checkbox label="The network is up" checked={works} onCheckedChange={setWorks} />
      <ActionButton
        size="lg"
        done="Sent"
        failed="Not sent"
        className="self-start"
        onAction={async () => {
          await new Promise((resolve) => setTimeout(resolve, 900));
          if (!works) throw new Error("Offline");
        }}
      >
        <SendIcon /> Send the letter
      </ActionButton>
    </div>
  );
}

/** The components as one surface that can be touched. Every tile works. */
export function Board({ look }: { look: string }) {
  const [focus, setFocus] = React.useState(72);
  const [items, setItems] = React.useState(morning);
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="breathe">
        <Tile
          data-mode="dark"
          names={[
            ["Scrubber", "components/scrubber.md"],
            ["LikeButton", "components/like-button.md"],
          ]}
          className="bg-card text-foreground [--share:1.45]"
        >
          <Player />
        </Tile>
        <Tile names={[["Dial", "components/dial.md"]]}>
          <div className="flex flex-1 items-center justify-center p-6 pb-2">
            <Dial
              label="Focus"
              value={focus}
              onValueChange={setFocus}
              caption={focus > 85 ? "Nobody calls" : focus > 40 ? "of the day in focus" : "A day of meetings"}
              className="w-full max-w-64"
            />
          </div>
        </Tile>
        <Tile
          names={[
            ["Dock", "components/dock.md"],
            ["Slider", "components/slider.md"],
            ["Switch", "components/switch.md"],
          ]}
        >
          <Rooms />
        </Tile>
      </div>

      <div className="breathe">
        <Tile names={[["RollingNumber", "components/rolling-number.md"]]}>
          <Price />
        </Tile>
        <Tile names={[["Lens", "components/lens.md"]]} over className="[--share:1.6]">
          <div className="relative flex-1 overflow-clip">
            <Coast className="absolute inset-0 size-full" />
            <Lens at={{ x: 0.76, y: 0.42 }} />
          </div>
        </Tile>
      </div>

      <div className="breathe">
        <Tile names={[["SortableList", "components/sortable-list.md"]]} className="[--share:1.2]">
          <div className="flex flex-1 flex-col justify-center p-5">
            <SortableList label="Plan for the morning" items={items} onItemsChange={setItems} />
          </div>
        </Tile>
        <Tile names={[["Motion", "motion.md"]]}>
          <div className="flex-1 p-5">
            <MotionCurve look={look} />
          </div>
        </Tile>
        <Tile
          names={[
            ["ActionButton", "components/action-button.md"],
            ["Checkbox", "components/checkbox.md"],
          ]}
        >
          <Send />
        </Tile>
      </div>
    </div>
  );
}
