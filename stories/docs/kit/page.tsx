import { Controls, DocsContext, Story, Unstyled, useOf } from "@storybook/addon-docs/blocks";
import { Check, Copy } from "lucide-react";
import * as React from "react";
import { Button, CodeBlock, cn } from "@/components/ui";
import { renderLine } from "./code";
import { Prose } from "./guide";
import { pages } from "./pages";

const kebab = (name: string) => name.replace(/([a-z\d])([A-Z])/g, "$1-$2").toLowerCase();
/** "With notes" and `WithNotes` are the same story. */
const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

function CopyPage({ source }: { source: string }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={() => navigator.clipboard.writeText(source).then(() => setCopied(true))}
    >
      {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy for an agent"}
    </Button>
  );
}

type StoryModule = React.ComponentProps<typeof Story>["of"];

function Example({ story, code, layout }: { story: StoryModule; code?: string; layout?: string }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  return (
    <div className="surface overflow-clip">
      <div
        className={cn(
          "bg-background",
          layout === "fullscreen"
            ? "isolate"
            : "grid min-h-40 grid-cols-1 items-center justify-items-center overflow-x-auto px-4 py-10 sm:px-8",
          layout === "padded" && "justify-items-stretch",
        )}
      >
        <Story of={story} />
      </div>
      {code && (
        <div className="border-separator border-t">
          <div className="flex px-3 py-2">
            <Button
              size="sm"
              variant="ghost"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setOpen(!open)}
            >
              {open ? "Hide code" : "Show code"}
            </Button>
          </div>
          <div id={id} hidden={!open} className="px-3 pb-3">
            <CodeBlock code={code} renderLine={renderLine} className="max-h-128 overflow-y-auto" />
          </div>
        </div>
      )}
    </div>
  );
}

/** The page of a component: what it is for, something to play with, and every example with its code. */
export function Page() {
  const { preparedMeta } = useOf("meta", ["meta"]);
  const context = React.useContext(DocsContext);
  const page = pages.get(kebab(preparedMeta.title.split("/").at(-1) ?? ""));
  const stories = context.componentStories().filter((story) => !story.tags.includes("!autodocs"));
  const [first, ...rest] = stories;
  if (!page || !first) return null;

  const codeFor = (name: string) =>
    [...page.examples].find(([title]) => plain(title) === plain(name === "Playground" ? "Basic" : name))?.[1];

  return (
    <>
      <Unstyled>
        <div className="mb-8">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <h1 className="type-title">{page.name}</h1>
            <CopyPage source={page.source} />
          </div>
          <div className="[&_p]:type-lead [&_p]:mt-3 [&_p]:mb-0">
            <Prose>{page.summary}</Prose>
          </div>
        </div>
      </Unstyled>

      <Unstyled>
        <Example story={first.moduleExport} code={codeFor(first.name)} layout={first.parameters.layout} />
      </Unstyled>

      {(page.use || page.avoid) && (
        <Unstyled>
          <div className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {page.use && <Prose>{page.use}</Prose>}
            {page.avoid && <Prose>{page.avoid}</Prose>}
          </div>
        </Unstyled>
      )}
      {page.more && <Prose>{page.more}</Prose>}

      <Unstyled>
        <h2 className="type-heading mt-12 mb-4" id="props">
          Props
        </h2>
      </Unstyled>
      <div className="overflow-x-auto">
        <Controls include={[...page.props, "children"]} sort="requiredFirst" />
      </div>

      {rest.map((story) => (
        <Unstyled key={story.id}>
          <section className="mt-14" id={plain(story.name)}>
            <h2 className="type-heading">
              {story.name.replace(/(?<=.)[A-Z]/g, (letter) => letter.toLowerCase())}
            </h2>
            {story.parameters.docs?.description?.story && (
              <div className="[&_p]:mt-2 [&_p]:mb-0 [&_p]:text-muted-foreground">
                <Prose>{story.parameters.docs.description.story}</Prose>
              </div>
            )}
            <div className="mt-5">
              <Example
                story={story.moduleExport}
                code={codeFor(story.name)}
                layout={story.parameters.layout}
              />
            </div>
          </section>
        </Unstyled>
      ))}
    </>
  );
}
