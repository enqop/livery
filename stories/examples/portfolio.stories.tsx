import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import * as React from "react";
import { expect } from "storybook/test";
import {
  ButtonLink,
  Carousel,
  ColorModeButton,
  DescriptionList,
  EnqopWordmark,
  SiteHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Theme,
} from "@/components/ui";
import { Cover } from "./parts/covers";
import { DrillPreview, IncidentPreview } from "./parts/previews";
import { RequestPath } from "./parts/request-path";

const work = [
  {
    id: "tidewater",
    name: "Tidewater",
    line: "Learn how the web travels",
    about: "Short lessons on networks. You send the request yourself and watch where it goes.",
    theme: "dusk",
    preview: <RequestPath />,
  },
  {
    id: "firedrill",
    name: "Firedrill",
    line: "Practise the outage first",
    about: "Simulated incidents that can be lost. Better here than at three in the morning.",
    theme: "enamel",
    preview: <DrillPreview />,
  },
  {
    id: "nightdesk",
    name: "Nightdesk",
    line: "One page for the worst hour",
    about: "An incident console that says first what broke, who has it and what changed.",
    theme: "relay",
    preview: <IncidentPreview />,
  },
];

const writing = [
  { date: "12 Mar", title: "Every button here is a verb", minutes: 4 },
  { date: "20 Feb", title: "A rollback is not a defeat", minutes: 7 },
  { date: "3 Jan", title: "Explaining a cache with a corner shop", minutes: 5 },
];

const walks = [
  { id: "dunes", title: "Shaped by wind", description: "Nine days, one ridge, no footprints." },
  { id: "tide", title: "Low water", description: "What a harbour keeps when the sea goes out." },
  { id: "orchard", title: "Orchard rows", description: "Counted from above, picked by hand." },
  { id: "dusk", title: "Slow evenings", description: "The sun takes an hour here. So did I." },
  { id: "snow", title: "First snow", description: "Everything loud is under it." },
  { id: "signal", title: "Warning light", description: "A lamp that has worked since 1911." },
  { id: "night", title: "Open late", description: "Three streets that never close." },
] as const;

/** Two stems and what they hold. The disc follows the pointer, but it can't leave. */
function Held() {
  const disc = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const follow = (event: PointerEvent) => {
      disc.current?.style.setProperty(
        "--at",
        String(Math.min(1, Math.max(0, event.clientY / window.innerHeight))),
      );
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, []);
  return (
    <div aria-hidden className="@container relative mx-auto w-full max-w-96 lg:mx-0 lg:ms-auto">
      <div className="flex h-[92cqw] justify-between">
        <span className="w-[17%] rounded-control bg-foreground shadow-overlay" />
        <span className="w-[17%] rounded-control bg-foreground shadow-overlay" />
      </div>
      <span
        ref={disc}
        className="absolute inset-x-[18.5%] top-0 aspect-square translate-y-[calc(var(--at,0.32)*46%)] rounded-full bg-[radial-gradient(circle_at_36%_26%,oklch(1_0_0/0.34),transparent_58%)] bg-signal shadow-overlay transition-[translate] duration-700 [corner-shape:round] ease-(--ease-settle)"
      />
    </div>
  );
}

function Portfolio() {
  return (
    <div className="min-h-dvh overflow-x-clip">
      <SiteHeader
        brand={<EnqopWordmark />}
        nav={[
          { label: "Work", href: "#work" },
          { label: "Writing", href: "#writing" },
          { label: "About", href: "#about" },
        ]}
        actions={<ColorModeButton />}
      />

      <main>
        <section className="page grid items-center gap-x-16 gap-y-14 pt-14 pb-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:pt-24 lg:pb-32">
          <div>
            {/* livery-allow font-size: the first line of a portfolio can be larger than any app needs */}
            <h1 className="type-display text-[clamp(3rem,1.2rem+7vw,6.5rem)]">
              Software that shows its work
            </h1>
            <p className="type-lead mt-7 max-w-[34ch] text-muted-foreground">
              I make tools for people who run things, and lessons for people who want to.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#work" size="lg">
                See the work <ArrowDown />
              </ButtonLink>
              <ButtonLink href="#contact" size="lg" variant="outline">
                Write to me
              </ButtonLink>
            </div>
          </div>
          <Held />
        </section>

        <section id="work" className="scroll-mt-16 border-separator border-y bg-card py-16 lg:py-24">
          <div className="page">
            <h2 className="type-title max-w-[18ch]">Three products, built from the same parts</h2>
            <p className="type-lead mt-4 max-w-[52ch] text-muted-foreground">
              They share every component on this page. Only the theme is different. All three work, so try
              them.
            </p>
            <Tabs
              defaultValue="tidewater"
              orientation="vertical"
              className="mt-12 gap-10 max-lg:flex-col! lg:gap-16"
            >
              <TabsList
                label="Products"
                className="shrink-0 [--hold-fit:min(var(--control-radius),1.25rem)] self-start max-lg:w-full lg:w-88"
              >
                {work.map((product) => (
                  <TabsTrigger
                    key={product.id}
                    value={product.id}
                    className="h-auto flex-col items-start gap-0 whitespace-normal rounded-(--hold-fit) px-5 py-4 text-start data-active:font-normal"
                  >
                    <span className="type-heading">{product.name}</span>
                    <span className="mt-0.5">{product.line}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
              {work.map((product) => (
                <TabsContent key={product.id} value={product.id}>
                  <Theme name={product.theme} className="rounded-surface p-4 sm:p-8 lg:min-h-144">
                    <p className="type-lead mb-7 max-w-[44ch]">{product.about}</p>
                    {product.preview}
                  </Theme>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        <section
          id="writing"
          className="page scroll-mt-16 grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[22rem_minmax(0,1fr)] lg:py-24"
        >
          <h2 className="type-title">Writing</h2>
          <ul className="border-separator border-t">
            {writing.map((post) => (
              <li key={post.title} className="border-separator border-b">
                <a
                  href="#writing"
                  className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5 text-inherit no-underline"
                >
                  <span className="type-small w-14 text-muted-foreground">{post.date}</span>
                  <span className="type-heading flex-1 basis-full decoration-signal decoration-4 underline-offset-6 group-hover:underline max-sm:order-last sm:basis-64">
                    {post.title}
                  </span>
                  <span className="type-small ms-auto text-muted-foreground sm:ms-0">{post.minutes} min</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-separator border-y bg-card py-16 lg:py-24">
          <div className="page">
            <h2 className="type-title text-center">Away from the screen</h2>
            <Carousel
              label="Pictures from walks"
              layout="arc"
              defaultValue="dusk"
              className="mt-8"
              items={walks.map((walk) => ({ ...walk, media: <Cover name={walk.id} /> }))}
            />
          </div>
        </section>

        <section
          id="about"
          className="page scroll-mt-16 grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[22rem_minmax(0,1fr)] lg:py-24"
        >
          <h2 className="type-title">About</h2>
          <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            <div className="type-body flex flex-col gap-4">
              <p>
                Most software hides what it does until it breaks. I like the other kind: the kind that tells
                you what is happening, why, and what you can do about it.
              </p>
              <p>
                Everything here is made with{" "}
                <a className="link" href="#ui">
                  Livery
                </a>
                , my own design system. Its source is open.
              </p>
            </div>
            <DescriptionList
              items={[
                { term: "Building now", description: "Tidewater" },
                { term: "Works with", description: "TypeScript, React, Go" },
                { term: "Source", description: "On GitHub" },
              ]}
            />
          </div>
        </section>
      </main>

      <Theme mode="dark" className="bg-background">
        <footer id="contact" className="page pt-16 sm:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <p className="type-title max-w-[16ch]">Have something that should explain itself?</p>
            <ButtonLink href="mailto:hello@example.com" size="lg" variant="signal">
              hello@example.com <ArrowUpRight />
            </ButtonLink>
          </div>
          <EnqopWordmark label={null} className="mt-16 -mb-[3.2%] h-auto w-full sm:mt-24" />
        </footer>
      </Theme>
    </div>
  );
}

const meta = {
  title: "Examples/Portfolio",
  component: Portfolio,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", theme: "enqop" },
} satisfies Meta<typeof Portfolio>;
export default meta;

/** A concept for enqop.com, with placeholder text. Three products appear in it, each in its own theme. */
export const Page: StoryObj<typeof meta> = { name: "Portfolio" };

export const Test: StoryObj<typeof meta> = {
  tags: ["!dev"],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: /Firedrill/ }));
    await userEvent.click(await canvas.findByRole("button", { name: "Roll back the deploy" }));
    await expect(await canvas.findByText(/taking it back is what ends/)).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: /Tidewater/ }));
    await expect(await canvas.findByRole("button", { name: "Send a request" })).toBeVisible();
  },
};
