import {
  ArrowUpRight,
  Compass,
  House,
  Library,
  NotebookPen,
  Pause,
  Plane,
  Play,
  Plus,
  Search,
  Send as SendIcon,
  Sprout,
  UserRound,
  Waves,
} from "lucide-react";
import * as React from "react";
import {
  ActionButton,
  BlockChart,
  Button,
  Card,
  Carousel,
  Checkbox,
  cn,
  Dial,
  Dock,
  Folder,
  Glass,
  IconButton,
  Journey,
  Lens,
  LikeButton,
  Orb,
  type OrbState,
  Receipt,
  RollingNumber,
  Scrubber,
  Slider,
  type SortableItem,
  SortableList,
  Switch,
  ToggleGroup,
} from "@/components/ui";
import { Coast } from "../../examples/parts/coast";
import { Cover, type CoverName } from "../../examples/parts/covers";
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
    <Glass
      ink="bottom"
      className="m-3 mb-12 flex sm:m-4 sm:mb-12 flex-1 flex-col justify-end gap-5 p-5 pt-14"
    >
      <div className="flex items-center gap-5">
        <span
          aria-hidden="true"
          className="relative size-24 shrink-0 max-sm:hidden animate-[spin_7s_linear_infinite] rounded-full bg-[repeating-radial-gradient(circle,oklch(0.24_0.02_165)_0_2px,oklch(0.31_0.02_165)_2px_3px)] shadow-overlay [corner-shape:round]"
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
    </Glass>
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

const covers: { id: CoverName; title: string; description: string }[] = [
  { id: "dunes", title: "Shaped by wind", description: "Nine days, one ridge, no footprints." },
  { id: "tide", title: "Low water", description: "What a harbour keeps when the sea goes out." },
  { id: "orchard", title: "Orchard rows", description: "Counted from above, picked by hand." },
  { id: "dusk", title: "Slow evenings", description: "The sun takes an hour here. So did we." },
  { id: "snow", title: "First snow", description: "Everything loud is under it." },
  { id: "signal", title: "Warning light", description: "A lamp that has worked since 1911." },
  { id: "night", title: "Open late", description: "Three streets that never close." },
];
const albums = covers.map((cover) => ({ ...cover, media: <Cover name={cover.id} /> }));
const papers = (...names: CoverName[]) =>
  covers
    .filter((cover) => names.includes(cover.id))
    .map((cover) => ({ label: cover.title, media: <Cover name={cover.id} /> }));

function Stories() {
  const [layout, setLayout] = React.useState("arc");
  return (
    <div className="flex flex-1 flex-col items-center gap-2 p-5">
      <ToggleGroup
        label="Layout"
        size="sm"
        value={layout}
        onValueChange={setLayout}
        items={[
          { value: "arc", label: "Arc" },
          { value: "spotlight", label: "Spotlight" },
          { value: "ring", label: "Ring" },
        ]}
      />
      <Carousel
        label="Photo stories"
        layout={layout as "arc"}
        defaultValue="dusk"
        items={albums}
        className="my-auto"
      />
    </div>
  );
}

function Flight() {
  const [way, setWay] = React.useState(38);
  const left = Math.round((1 - way / 100) * 770);
  return (
    <div className="flex flex-1 flex-col justify-center p-6 pb-3">
      <Journey
        label="Flight to Tokyo"
        from={{ name: "LIS", note: "Lisbon" }}
        to={{ name: "HND", note: "Tokyo" }}
        value={way}
        onValueChange={setWay}
        icon={<Plane className="rotate-45 fill-current" />}
        figure={`${Math.floor(left / 60)}h ${String(left % 60).padStart(2, "0")}m`}
        caption="until landing"
      />
    </div>
  );
}

const jobs: { value: OrbState; label: string; says: string }[] = [
  { value: "reading", label: "Read", says: "Reading the brief" },
  { value: "searching", label: "Search", says: "Searching your library" },
  { value: "writing", label: "Write", says: "Writing a first draft" },
  { value: "listening", label: "Listen", says: "Listening" },
];

function Agent() {
  const [job, setJob] = React.useState<string>("searching");
  const now = jobs.find((one) => one.value === job);
  return (
    <div className="flex flex-1 flex-col items-center justify-between gap-5 p-6 pb-4">
      <Orb state={now?.value} label={now?.says} size={148} className="type-subheading flex-col gap-3" />
      <ToggleGroup label="What the agent does" size="sm" value={job} onValueChange={setJob} items={jobs} />
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 12 }, (_, index) => `${String(index * 2).padStart(2, "0")}:00`);
const crowds = {
  library: [5, 5, 560, 120],
  bar: [11, 2, 90, 620],
} as const;

function Visits() {
  const [place, setPlace] = React.useState<string>("library");
  const [peak, wide, week, weekend] = crowds[place as keyof typeof crowds];
  return (
    <div className="flex flex-1 flex-col gap-4 p-6 pb-2">
      <ToggleGroup
        label="Place"
        size="sm"
        value={place}
        onValueChange={setPlace}
        items={[
          { value: "library", label: "Library" },
          { value: "bar", label: "Night bar" },
        ]}
      />
      <BlockChart
        className="my-auto"
        label="Visits by day and hour"
        rows={days}
        columns={hours}
        max={720}
        values={days.map((_, day) =>
          hours.map((_, slot) =>
            Math.round(
              20 +
                Math.exp(-((slot - peak) ** 2) / wide) * (day < 5 ? week : weekend) +
                ((day * 37 + slot * 53) % 90),
            ),
          ),
        )}
      />
    </div>
  );
}

function Printer() {
  const [table, setTable] = React.useState(9);
  const [there, setThere] = React.useState(true);
  return (
    <div className="flex min-h-112 flex-1 flex-col items-center p-6 pb-3">
      {there ? (
        <Receipt
          title="Night Kitchen"
          note={`Table ${table}, 22:14`}
          lines={[
            { count: 2, label: "Miso ramen", amount: "28.00" },
            { count: 1, label: "Gyoza, six", amount: "8.50" },
            { count: 2, label: "Yuzu soda", amount: "9.00" },
          ]}
          total="45.50"
          code={`NK-2214-${table}`}
          onTake={() => setThere(false)}
        />
      ) : (
        <Button
          className="enter my-auto"
          onClick={() => {
            setTable((n) => (n % 12) + 1);
            setThere(true);
          }}
        >
          Print the next one
        </Button>
      )}
    </div>
  );
}

/** The components as one surface that can be touched. Every tile works. */
export const Board = React.memo(function Board({ look }: { look: string }) {
  const [focus, setFocus] = React.useState(72);
  const [items, setItems] = React.useState(morning);
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="breathe">
        <Tile
          names={[
            ["Glass", "components/glass.md"],
            ["Scrubber", "components/scrubber.md"],
            ["LikeButton", "components/like-button.md"],
          ]}
          over
          className="[--share:1.45]"
        >
          <Cover name="dunes" className="absolute inset-0 size-full" />
          <Player />
        </Tile>
        <Tile names={[["Dial", "components/dial.md"]]}>
          <div className="flex flex-1 items-center justify-center p-6 pb-2">
            <Dial
              look="knob"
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
        <Tile names={[["Carousel", "components/carousel.md"]]} className="[--share:2.1]">
          <Stories />
        </Tile>
        <Tile names={[["Receipt", "components/receipt.md"]]}>
          <Printer />
        </Tile>
      </div>

      <div className="breathe">
        <Tile names={[["Folder", "components/folder.md"]]} className="[--share:1.7]">
          <div className="flex flex-1 flex-wrap items-end justify-center gap-x-10 gap-y-12 p-8 pt-14">
            <Folder
              name="Field studies"
              items={papers("dunes", "tide", "orchard", "snow")}
              action={<IconButton label="Add a study" icon={<Plus />} variant="default" size="sm" />}
              className="w-52"
            />
            <Folder name="Night reels" items={papers("dusk", "signal", "night")} className="w-52" />
          </div>
        </Tile>
        <Tile names={[["Orb", "components/orb.md"]]}>
          <Agent />
        </Tile>
        <Tile names={[["Journey", "components/journey.md"]]}>
          <Flight />
        </Tile>
      </div>

      <div className="breathe">
        <Tile names={[["BlockChart", "components/block-chart.md"]]} className="[--share:1.6]">
          <Visits />
        </Tile>
        <Tile names={[["RollingNumber", "components/rolling-number.md"]]}>
          <Price />
        </Tile>
      </div>

      <div className="breathe">
        <Tile names={[["Lens", "components/lens.md"]]} over>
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
});
