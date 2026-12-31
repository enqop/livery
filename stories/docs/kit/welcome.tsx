import { Unstyled } from "@storybook/addon-docs/blocks";
import { ArrowRight } from "lucide-react";
import * as React from "react";
import { type Point, previewTheme, rememberTheme, ThemeMap } from "@/components/studio";
import { places, type Recipe, type ShippedTheme } from "@/components/theme";
import { ButtonLink, Card, CodeBlock } from "@/components/ui";
import { Board, Tile } from "./board";
import { useLook } from "./look";
import { catalogue, pageFor } from "./pages";

const examples = [
  ["portfolio", "Portfolio", "A personal site that shows the work instead of describing it."],
  ["lesson", "Lesson", "One idea on one page: read it, touch it, answer it."],
  ["control-room", "Control room", "An outage to practise on. It runs, and it can go wrong."],
  ["operations", "Operations", "An incident while it happens, for people who look at it all day."],
  ["billing", "Billing", "Plans, limits, invoices and a payment that failed."],
] as const;

const story = (id: string) => `./?path=/story/${id}`;

/** The point of the theme that the toolbar put on the page. */
function here(): Point | null {
  const [x, y] = places[document.documentElement.dataset.theme as ShippedTheme] ?? [];
  return x === undefined || y === undefined ? null : { x, y };
}

/** Changes the theme of the page. The rest of the page doesn't render again while it does. */
function MapTile() {
  const look = useLook();
  const [point, setPoint] = React.useState<Point | null>(here);
  // The toolbar moves the handle too.
  React.useEffect(() => {
    if (!look.startsWith("studio")) setPoint(here());
  }, [look]);
  React.useEffect(() => () => previewTheme(null), []);

  const later = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const move = (next: Point, recipe: Recipe) => {
    setPoint(next);
    previewTheme(recipe);
    clearTimeout(later.current);
    later.current = setTimeout(() => rememberTheme(recipe), 200);
  };

  return (
    <Tile names={[["ThemeMap", "theming.md"]]} over className="enter min-h-104">
      <ThemeMap point={point} onPointChange={move} className="min-h-0 flex-1" />
    </Tile>
  );
}

export function Welcome() {
  const look = useLook();
  return (
    <Unstyled>
      <header className="grid grid-cols-1 gap-x-12 gap-y-10 pb-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
        <div className="enter-list flex flex-col items-start lg:pt-6 lg:pb-8">
          {/* livery-allow font-size: the first line of a site can be larger than any app needs */}
          <h1 className="type-display max-w-[11ch] text-[clamp(2.75rem,1.4rem+4vw,4.5rem)] leading-[0.98]">
            Components you want to touch
          </h1>
          <p className="type-lead mt-5 max-w-[36ch] text-muted-foreground">
            Livery is for React, and every tile here is made of it. Move the handle on the map, and the whole
            page changes character.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <ButtonLink size="lg" href={pageFor("install.md")} target="_top">
              Install <ArrowRight />
            </ButtonLink>
            <ButtonLink size="lg" variant="outline" href={story("start-theme-studio--studio")} target="_top">
              Make a theme
            </ButtonLink>
          </div>
        </div>
        <MapTile />
      </header>

      <Board look={look} />

      <section className="mt-20 grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-2">
        <div>
          <h2 className="type-title">Made to be used by agents too</h2>
          <p className="type-body measure mt-4">
            Copy the skills into your project, and Claude Code, Codex and others know how to build with it.
            The code explains itself, and a check tells them what went around the system.{" "}
            <a className="link" href={pageFor("agents.md")} target="_top">
              How that works
            </a>
          </p>
        </div>
        <CodeBlock
          className="self-end"
          code={
            "npx shadcn@latest add enqop/livery/skills\nnpx shadcn@latest add enqop/livery/tools\n\nbun scripts/livery/cli check src"
          }
        />
      </section>

      <section className="mt-20">
        <h2 className="type-title">See it at work</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {examples.map(([id, name, text], index) => (
            <li key={id} className={index < 3 ? "reveal lg:col-span-2" : "reveal lg:col-span-3"}>
              <Card className="pressable h-full hover:shadow-raised">
                <a
                  href={story(`examples-${id}--page`)}
                  target="_top"
                  className="group flex h-full flex-col gap-1.5 p-6"
                >
                  <span className="type-heading flex items-center justify-between">
                    {name}
                    <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="text-muted-foreground">{text}</span>
                </a>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="type-title">Everything in it</h2>
        <dl className="mt-6 flex flex-col gap-6">
          {[...catalogue].map(([group, pages]) => (
            <div key={group} className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-[14rem_minmax(0,1fr)]">
              <dt className="type-subheading">{group}</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1.5">
                {pages.map((page) => (
                  <a
                    key={page.file}
                    className="link"
                    href={pageFor(page.file)}
                    target="_top"
                    title={page.summary}
                  >
                    {page.name}
                  </a>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </Unstyled>
  );
}
