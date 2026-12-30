import {
  Badge,
  Button,
  Card,
  CodeBlock,
  cn,
  Meter,
  Pagination,
  Spinner,
  Steps,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsTrigger,
  ToggleGroup,
} from "@enqop/livery";
import { contrast, pairs, toHex } from "@enqop/livery/theme";
import { Unstyled } from "@storybook/addon-docs/blocks";
import { Check, Play, X } from "lucide-react";
import * as React from "react";
import { readColor, useLook } from "./look";

function Section({ title, children, about }: React.PropsWithChildren<{ title: string; about?: string }>) {
  return (
    <section className="mt-16">
      <h2 className="type-heading">{title}</h2>
      {about && <p className="type-body measure mt-2 text-muted-foreground">{about}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Head({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <div>
      <h1 className="type-title">{title}</h1>
      <p className="type-lead mt-4 max-w-[52ch]">{children}</p>
    </div>
  );
}

/* ---- The hold ---- */

function Letters() {
  const letters = "type-caption mt-4 text-muted-foreground";
  return (
    <div className="surface grid grid-cols-1 divide-y divide-separator bg-background sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      <figure className="flex flex-col items-center px-6 pt-10 pb-5">
        <svg viewBox="122 12 196 87" className="h-28 w-full" role="img" aria-label="The letters q, o and p">
          <g fill="currentColor">
            <path d="M168.9 97.2H184.6V15.7H172.4L168.9 26.1ZM150.4 75.4Q160.8 75.4 168.4 70.5Q176 65.6 176 59.7L169.1 52.6Q169.1 57.6 165.2 61.1Q161.2 64.6 155.8 64.6Q150 64.6 146.8 60.7Q143.6 56.8 143.6 45.3Q143.6 33.8 146.8 29.9Q150 26 155.8 26Q161.2 26 165.2 29.5Q169.1 33 169.1 37.9L176 30.9Q176 25.1 168.4 20.1Q160.8 15.2 150.4 15.2Q138.5 15.2 133.1 23.1Q127.7 31 127.7 45.2Q127.7 59.5 133.1 67.4Q138.5 75.4 150.4 75.4Z" />
            <path d="M220.2 75.4Q236.1 75.4 242.9 67.7Q249.7 59.9 249.7 45.1Q249.7 30.4 242.9 22.7Q236.1 15.1 220.2 15.1Q204.5 15.1 197.6 22.7Q190.8 30.4 190.8 45.1Q190.8 59.9 197.6 67.7Q204.5 75.4 220.2 75.4ZM220.2 64.8Q214.2 64.8 210.4 60.9Q206.5 57 206.5 45.2Q206.5 33.4 210.4 29.6Q214.2 25.7 220.2 25.7Q226.3 25.7 230.1 29.6Q234 33.4 234 45.2Q234 57 230.1 60.9Q226.3 64.8 220.2 64.8Z" />
            <path d="M255.7 97.2H271.4V25.2L267.9 15.7H255.7ZM290.2 75.4Q302 75.4 307.4 67.4Q312.8 59.4 312.8 45.2Q312.8 31 307.4 23.1Q302 15.2 290.2 15.2Q279.8 15.2 272.1 20.1Q264.5 25.1 264.5 30.9L271.4 37.9Q271.4 33 275.4 29.5Q279.4 26 284.8 26Q290.6 26 293.8 30Q296.9 33.9 296.9 45.3Q296.9 56.8 293.8 60.7Q290.6 64.6 284.8 64.6Q279.4 64.6 275.4 61.2Q271.4 57.7 271.4 52.6L264.5 59.7Q264.5 65.6 272.1 70.5Q279.8 75.4 290.2 75.4Z" />
          </g>
        </svg>
        <figcaption className={letters}>The end of the name</figcaption>
      </figure>
      <figure className="flex flex-col items-center px-6 pt-10 pb-5">
        <svg viewBox="122 12 196 87" className="h-28 w-full" role="img" aria-label="Two stems and a circle">
          <path d="M168.9 15.7h15.7v81.5h-15.7zM255.7 15.7h15.7v81.5h-15.7z" fill="currentColor" />
          <circle cx="220.2" cy="45.2" r="29" fill="var(--signal)" />
        </svg>
        <figcaption className={letters}>Two stems and what is between them</figcaption>
      </figure>
      <figure className="flex flex-col items-center px-6 pt-10 pb-5">
        <div className="grid h-28 w-full place-items-center">
          <span className="hold type-heading rounded-control px-7 py-3">Today</span>
        </div>
        <figcaption className={letters}>The current thing, held</figcaption>
      </figure>
    </div>
  );
}

function Meet({ name, children, wide }: React.PropsWithChildren<{ name: string; wide?: boolean }>) {
  return (
    <div
      className={cn("flex min-w-0 flex-col gap-4 border-separator border-t pt-4", wide && "sm:col-span-2")}
    >
      <h3 className="type-label text-muted-foreground">{name}</h3>
      {children}
    </div>
  );
}

export function TheHold() {
  const [page, setPage] = React.useState(2);
  return (
    <Unstyled>
      <Head title="The hold">
        One sign for the current thing, everywhere. People learn it once, on the first tab they open.
      </Head>
      <div className="mt-10">
        <Letters />
      </div>
      <Section
        title="Where you meet it"
        about="Each of these says the same: you are here, or this is happening. Try them."
      >
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
          <Meet name="The open tab">
            <Tabs defaultValue="runs">
              <TabsList label="Project">
                <TabsTrigger value="runs">Runs</TabsTrigger>
                <TabsTrigger value="logs">Logs</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
            </Tabs>
          </Meet>
          <Meet name="The chosen option">
            <ToggleGroup
              label="Period"
              defaultValue="week"
              className="self-start"
              items={[
                { value: "day", label: "Day" },
                { value: "week", label: "Week" },
                { value: "month", label: "Month" },
              ]}
            />
          </Meet>
          <Meet name="The step you have reached">
            <Steps
              current={1}
              items={[
                { label: "Account", href: "#account" },
                { label: "Repository" },
                { label: "First deploy" },
              ]}
            />
          </Meet>
          <Meet name="How full it is">
            <Meter label="Storage" value={68} limit={90} />
            <span className="mt-2 flex items-center gap-3">
              <Spinner label="Working" className="size-7" /> <span className="type-small">Still working</span>
            </span>
          </Meet>
          <Meet name="The row that is open" wide>
            <Card>
              <Table label="Runs">
                <TableHeader>
                  <TableRow>
                    <TableHead>Run</TableHead>
                    <TableHead>State</TableHead>
                    <TableHead align="end">Took</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    ["#418", "Done", "2 min 12 s"],
                    ["#417", "Done", "2 min 4 s"],
                    ["#416", "Failed", "41 s"],
                  ].map(([run, state, took], index) => (
                    <TableRow key={run} selected={index === 1}>
                      <TableCell className="font-medium">{run}</TableCell>
                      <TableCell>{state}</TableCell>
                      <TableCell align="end">{took}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="border-separator border-t px-4 py-2.5">
                <Pagination page={page} pageSize={3} total={418} onPageChange={setPage} noun="runs" />
              </div>
            </Card>
          </Meet>
        </div>
      </Section>
      <Section
        title="In your own markup"
        about="Put it behind the state it stands for. The class draws the sign of the theme, and takes the text colour with it."
      >
        <CodeBlock
          code={'<a aria-current="page" className="rounded-control px-4 py-2 aria-[current]:hold">Runs</a>'}
        />
      </Section>
    </Unstyled>
  );
}

/* ---- Colour ---- */

const surfaces = [
  ["background", "foreground", "The page"],
  ["card", "card-foreground", "Cards, dialogs, fields"],
  ["muted", "muted-foreground", "Quiet areas, and quiet text"],
  ["secondary", "secondary-foreground", "The second action"],
  ["primary", "primary-foreground", "The main action"],
  ["signal", "signal-foreground", "What is current or live"],
] as const;
const tones = ["success", "warning", "info", "destructive"] as const;

const hex = (name: string) => toHex(readColor(`var(--${name})`));
/** Rounded down, so that 4.49 never reads as 4.5. */
const ratio = (text: string, on: string) =>
  Math.floor(contrast(readColor(`var(--${text})`), readColor(`var(--${on})`)) * 10) / 10;

export function Colour() {
  useLook();
  return (
    <Unstyled>
      <Head title="Colour">
        Named by the job, never by the hue. Change the theme or the mode in the toolbar and every value here
        changes with it.
      </Head>

      <Section
        title="Surfaces and actions"
        about="Each one comes with the text colour that is readable on it."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {surfaces.map(([surface, text, use]) => (
            <div
              key={surface}
              className="flex min-h-40 flex-col justify-between rounded-surface border p-5"
              style={{ backgroundColor: `var(--${surface})`, color: `var(--${text})` }}
            >
              <div>
                <p className="type-subheading">{surface}</p>
                <p className="type-small">{use}</p>
              </div>
              <p className="type-caption flex justify-between font-mono">
                <span>{hex(surface)}</span>
                <span>{ratio(text, surface).toFixed(1)}:1</span>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Tones"
        about="For states. A tone never comes alone: a word or an icon says the same thing next to it."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tones.map((tone) => (
            <div key={tone} className="overflow-clip rounded-surface border">
              <div className="h-14" style={{ backgroundColor: `var(--${tone})` }} />
              <div
                className="p-4"
                style={{ backgroundColor: `var(--${tone}-soft)`, color: `var(--${tone}-text)` }}
              >
                <p className="type-subheading">{tone}</p>
                <p className="type-caption mt-1 font-mono">
                  {ratio(`${tone}-text`, `${tone}-soft`).toFixed(1)}:1
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Data"
        about="Five colours that stay apart, for people with red or green colour blindness too. The signal colour isn't one of them: a line in a chart isn't more current than the line beside it."
      >
        <div className="flex flex-col gap-2">
          {[1, 2, 3, 4, 5].map((index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="type-caption w-20 font-mono">chart-{index}</span>
              <span
                className="h-6 rounded-sm"
                style={{
                  width: `${[72, 58, 49, 37, 24][index - 1]}%`,
                  backgroundColor: `var(--chart-${index})`,
                }}
              />
              <span className="type-caption font-mono text-muted-foreground">{hex(`chart-${index}`)}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Contrast, measured on this page"
        about="Every combination the components use. The tests measure the same list in every theme and mode."
      >
        <Card>
          <Table label="Contrast" stickyHeader containerClassName="max-h-128">
            <TableHeader>
              <TableRow>
                <TableHead>Text or mark</TableHead>
                <TableHead>On</TableHead>
                <TableHead align="end">Needs</TableHead>
                <TableHead align="end">Has</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pairs.map((pair) => {
                const has = ratio(pair.text, pair.on);
                return (
                  <TableRow key={`${pair.text} ${pair.on}`}>
                    <TableCell className="font-mono">{pair.text}</TableCell>
                    <TableCell className="font-mono">{pair.on}</TableCell>
                    <TableCell align="end">{pair.least}</TableCell>
                    <TableCell align="end">
                      <span className="inline-flex items-center gap-2 font-medium">
                        {has.toFixed(1)}
                        {has >= pair.least ? (
                          <Check className="size-4 text-success-text" aria-label="Passes" />
                        ) : (
                          <X className="size-4 text-destructive-text" aria-label="Fails" />
                        )}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      </Section>
    </Unstyled>
  );
}

/* ---- Type ---- */

const styles = [
  ["type-display", "Bridges hold", "The first line of a site. Once, or not at all"],
  ["type-title", "What the river did last night", "The name of a page or a section"],
  ["type-heading", "Repairs before the winter", "The start of a part"],
  ["type-subheading", "North span", "Cards, dialogs, small groups"],
  [
    "type-lead",
    "The water rose two metres in four hours, and nobody had to leave.",
    "The sentence after a title",
  ],
  [
    "type-body",
    "Every sensor reports once a minute. When three in a row are missing, someone goes to look.",
    "Text",
  ],
  ["type-label", "Sensor name", "Buttons, labels, navigation"],
  ["type-small", "Changed by Inés Duarte on Tuesday", "Second lines, tables"],
  ["type-caption", "Measured at 06:40", "Axes, times, notes"],
  ["type-figure", "1,284", "A number that is the point"],
] as const;

export function Type() {
  const look = useLook();
  const list = React.useRef<HTMLDListElement>(null);
  const [sizes, setSizes] = React.useState<string[]>([]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: sizes and fonts change with the look
  React.useEffect(() => {
    const samples = [...(list.current?.querySelectorAll("dd") ?? [])];
    setSizes(
      samples.map((sample) => {
        const { fontSize, lineHeight, fontFamily } = getComputedStyle(sample);
        const family = fontFamily.split(",")[0]?.replaceAll('"', "") ?? "";
        return `${family}, ${Number.parseFloat(fontSize).toFixed(0)}/${Number.parseFloat(lineHeight).toFixed(0)}`;
      }),
    );
  }, [look]);

  return (
    <Unstyled>
      <Head title="Type">
        Ten complete styles. Each one sets family, size, weight and leading together, so nobody has to put a
        heading together from parts.
      </Head>
      <dl ref={list} className="mt-12">
        {styles.map(([name, sample, use], index) => (
          <div
            key={name}
            className="grid grid-cols-1 items-baseline gap-x-10 gap-y-2 border-separator border-t py-6 md:grid-cols-[15rem_minmax(0,1fr)]"
          >
            <dt>
              <code className="type-small font-mono font-medium">{name}</code>
              <span className="type-caption mt-1 block text-muted-foreground">{use}</span>
              <span className="type-caption block text-muted-foreground">{sizes[index]}</span>
            </dt>
            <dd className={cn(name, "min-w-0")}>{sample}</dd>
          </div>
        ))}
      </dl>
      <Section title="Three voices" about="A theme brings its own. They are open fonts, and ship with it.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {(
            [
              ["font-heading", "Headings", "font-heading font-(--display-weight)"],
              ["font-sans", "Everything you read", "font-sans"],
              ["font-mono", "Code", "font-mono"],
            ] as const
          ).map(([name, use, className]) => (
            <div key={name} className="surface p-5">
              <p className={cn("type-title", className)}>Rag 0123</p>
              <p className={cn("type-small mt-4", className)}>
                ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz ¿?¡! áéñü
              </p>
              <p className="type-caption mt-4 text-muted-foreground">
                <code className="font-mono">{name}</code> {use}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </Unstyled>
  );
}

/* ---- Shape and motion ---- */

const moves = [
  ["duration-fast", "ease-move", "Hover and press"],
  ["duration-base", "ease-move", "Menus and small changes"],
  ["duration-slow", "ease-move", "Dialogs and sheets"],
  ["duration-slow", "ease-settle", "Things that slide into place"],
] as const;

export function ShapeAndMotion() {
  const look = useLook();
  const [there, setThere] = React.useState(false);
  const read = (name: string) =>
    getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
  // biome-ignore lint/correctness/useExhaustiveDependencies: the values change with the look
  const value = React.useMemo(
    () =>
      Object.fromEntries(
        ["spacing", "control-height", "press-shift", "corner"].map((name) => [name, read(name)]),
      ),
    [look],
  );
  return (
    <Unstyled>
      <Head title="Shape and motion">
        How round, how deep, how close together and how fast. This is where one theme stops looking like
        another.
      </Head>

      <Section
        title="Corners"
        about={`Rows inside a card follow the card. The kind of corner is CSS too: here it is ${value.corner}.`}
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {(
            [
              ["rounded-control", "Buttons"],
              ["rounded-field", "Fields"],
              ["rounded-surface", "Cards"],
              ["rounded-item", "Rows in a menu"],
            ] as const
          ).map(([name, use]) => (
            <div key={name}>
              <div className={cn("h-24 border-2 border-foreground bg-card", name)} />
              <p className="type-caption mt-2">
                <code className="font-mono">{name}</code>
                <span className="block text-muted-foreground">{use}</span>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Depth" about="Three levels, and no more. A flat theme leaves the first two empty.">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {(
            [
              ["shadow-control", "What can be pressed"],
              ["shadow-surface", "What lies on the page"],
              ["shadow-overlay", "What floats above it"],
            ] as const
          ).map(([name, use]) => (
            <div key={name} className={cn("rounded-surface border bg-card p-5", name)}>
              <code className="type-small font-mono font-medium">{name}</code>
              <p className="type-caption mt-1 text-muted-foreground">{use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Density"
        about={`One unit, ${value.spacing}, is behind every gap and every padding. A control is ${value["control-height"]} high, and never less than 44 pixels under a finger.`}
      >
        <div className="flex flex-wrap items-end gap-3">
          {[1, 2, 3, 4, 6, 8, 12, 16, 20].map((step) => (
            <div key={step} className="flex flex-col items-center gap-2">
              <span
                className="block bg-foreground"
                style={{ width: `calc(var(--spacing) * ${step})`, height: `calc(var(--spacing) * ${step})` }}
              />
              <span className="type-caption font-mono">{step}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Motion"
        about="Things move because they came from somewhere. With reduced motion on, they arrive at once."
      >
        <Button variant="signal" onClick={() => setThere(!there)}>
          <Play /> {there ? "Send them back" : "Send them across"}
        </Button>
        <ul className="mt-6 flex flex-col gap-5">
          {moves.map(([duration, ease, use]) => (
            <li key={duration + ease}>
              <p className="type-caption mb-2 flex flex-wrap justify-between gap-x-4">
                <span>{use}</span>
                <code className="font-mono text-muted-foreground">
                  {duration} {ease}
                </code>
              </p>
              <div className="@container h-9 rounded-control bg-muted">
                <span
                  className="hold block h-full w-16 rounded-control"
                  style={{
                    transition: `transform var(--${duration}) var(--${ease})`,
                    transform: there ? "translateX(calc(100cqw - 100%))" : "none",
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="States"
        about="The same button at rest, pressed, focused and unavailable. Press the first one."
      >
        <div className="flex flex-wrap items-center gap-5">
          <Button>At rest</Button>
          <Button
            style={{ translate: "0 var(--press-shift)", scale: "var(--press-scale)", boxShadow: "none" }}
          >
            Pressed
          </Button>
          <Button
            style={{
              outline: "2px solid var(--ring)",
              outlineOffset: "2px",
              boxShadow: "0 0 0 2px var(--signal)",
            }}
          >
            Focused
          </Button>
          <Button disabled>Unavailable</Button>
          <Badge>Not a button</Badge>
        </div>
      </Section>
    </Unstyled>
  );
}
