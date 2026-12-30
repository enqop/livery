import { ButtonLink, CodeBlock, EnqopWordmark, Theme, ToggleGroup } from "@enqop/ui";
import { Unstyled } from "@storybook/addon-docs/blocks";
import { ArrowRight } from "lucide-react";
import * as React from "react";
import { Specimen } from "../../start/specimen";
import { useLook } from "./look";
import { catalogue, pageFor } from "./pages";

const themes = [
  { value: "enqop", label: "Enqop" },
  { value: "dusk", label: "Dusk" },
  { value: "enamel", label: "Enamel" },
  { value: "relay", label: "Relay" },
];

const examples = [
  ["portfolio", "Portfolio", "A personal site that shows the work instead of describing it."],
  ["lesson", "Lesson", "One idea on one page: read it, touch it, answer it."],
  ["control-room", "Control room", "An outage to practise on. It runs, and it can go wrong."],
  ["operations", "Operations", "An incident while it happens, for people who look at it all day."],
  ["billing", "Billing", "Plans, limits, invoices and a payment that failed."],
] as const;

const story = (id: string) => `./?path=/story/${id}`;

export function Welcome() {
  const look = useLook();
  const [theme, setTheme] = React.useState("enqop");
  // The toolbar changes the whole page. The panel follows it, until someone picks here.
  React.useEffect(() => setTheme(look.split(" ")[0] ?? "enqop"), [look]);

  return (
    <Unstyled>
      <div className="grid grid-cols-1 items-end gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <h1>
          <EnqopWordmark label="Enqop UI" className="h-auto w-full max-w-160" />
        </h1>
        <div>
          <p className="type-lead">
            React components that keep their behaviour and change their character. Pick a theme, or make one
            from two colours.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <ButtonLink href={pageFor("install.md")} target="_top">
              Install <ArrowRight />
            </ButtonLink>
            <ButtonLink variant="outline" href={story("start-theme-studio--studio")} target="_top">
              Make a theme
            </ButtonLink>
          </div>
        </div>
      </div>

      <section className="mt-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h2 className="type-subheading">The same page in four themes</h2>
          <ToggleGroup label="Theme" value={theme} onValueChange={setTheme} items={themes} />
        </div>
        <Theme name={theme} className="surface overflow-clip bg-background p-5 sm:p-8">
          <Specimen />
        </Theme>
      </section>

      <section className="mt-20 grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-2">
        <div>
          <h2 className="type-title">Made to be used by agents too</h2>
          <p className="type-body measure mt-4">
            One command sets a project up and teaches Claude Code, Codex and others how to build with it. The
            documentation is inside the package, and a check tells them what went around the system.{" "}
            <a className="link" href={pageFor("agents.md")} target="_top">
              How that works
            </a>
          </p>
        </div>
        <CodeBlock
          className="self-end"
          code={"bun add @enqop/ui lucide-react\nbunx enqop-ui init\n\nbunx enqop-ui check"}
        />
      </section>

      <section className="mt-20">
        <h2 className="type-title">See it at work</h2>
        <ul className="mt-6 border-t">
          {examples.map(([id, name, text]) => (
            <li key={id} className="border-separator border-b">
              <a
                href={story(`examples-${id}--page`)}
                target="_top"
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)_auto]"
              >
                <span className="type-heading">{name}</span>
                <span className="col-start-1 text-muted-foreground sm:col-start-2">{text}</span>
                <ArrowRight className="col-start-2 row-start-1 size-5 self-center transition-transform group-hover:translate-x-1 sm:col-start-3" />
              </a>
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
