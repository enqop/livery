import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowLeft, ArrowRight, Bookmark, X } from "lucide-react";
import * as React from "react";
import { expect, within } from "storybook/test";
import {
  Alert,
  Button,
  ButtonLink,
  CodeBlock,
  IconButton,
  RadioGroup,
  Steps,
  Term,
  Toaster,
  toast,
} from "@/components/ui";
import { RequestPath } from "./parts/request-path";

const worker = `export default {
  async fetch(request, env, ctx) {
    const cache = caches.default;
    const saved = await cache.match(request);
    if (saved) return saved;

    const fresh = await fetch(request);
    ctx.waitUntil(cache.put(request, fresh.clone()));
    return fresh;
  },
};`;

const parts = ["The long way round", "What the edge keeps", "In code", "Check yourself"];

function Question({ onRight }: { onRight: () => void }) {
  const [answer, setAnswer] = React.useState<string>();
  const [checked, setChecked] = React.useState(false);
  const right = answer === "edge";
  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
        if (right) onRight();
      }}
    >
      <RadioGroup
        variant="card"
        label="A thousand people in Lisbon open the same page within a minute. How many requests reach your server?"
        value={answer ?? ""}
        onValueChange={(value) => {
          setAnswer(value);
          setChecked(false);
        }}
        error={checked && !answer ? "Choose an answer first. A guess is fine." : undefined}
        items={[
          { value: "all", label: "A thousand", description: "One for each reader." },
          { value: "edge", label: "About one", description: "The edge answers the rest from its copy." },
          { value: "none", label: "None", description: "The edge has every page from the start." },
        ]}
      />
      {checked && answer && (
        <Alert tone={right ? "success" : "warning"} title={right ? "Right" : "Not quite"}>
          {right
            ? "The first reader pays for the trip. Everyone after them gets the copy, until it expires."
            : answer === "all"
              ? "That is what happens without an edge. With one, the first answer is kept and given to the others."
              : "The edge starts empty. Someone has to be first, and that request goes all the way."}
        </Alert>
      )}
      <div>
        <Button type="submit" variant={checked && right ? "outline" : "default"}>
          {checked && !right && answer ? "Check again" : "Check"}
        </Button>
      </div>
    </form>
  );
}

function Lesson() {
  const [passed, setPassed] = React.useState(false);
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-separator border-b bg-background/92 backdrop-blur-md">
        <div className="page flex h-16 items-center gap-4 sm:gap-8">
          <IconButton label="Leave the lesson" icon={<X />} className="-ms-2" tooltip="bottom" />
          <Steps
            variant="bar"
            label="Lesson"
            current={passed ? 4 : 3}
            items={["Names", "Addresses", "Distance", "Copies", "Expiry", "Workers", "Limits"].map(
              (label, index) => ({
                label,
                href: `#lesson-${index + 1}`,
              }),
            )}
            className="flex-1"
          />
          <span className="type-small whitespace-nowrap text-muted-foreground">4 of 7</span>
        </div>
      </header>

      <main className="page grid grid-cols-1 gap-x-16 pt-10 pb-24 sm:pt-16 lg:grid-cols-[13rem_minmax(0,42rem)]">
        <nav aria-label="In this lesson" className="sticky top-28 hidden self-start lg:block">
          <ol className="type-small flex flex-col gap-0.5">
            {parts.map((part, index) => (
              <li key={part}>
                <a
                  href={`#part-${index + 1}`}
                  aria-current={index === 0 ? "location" : undefined}
                  className="flex min-h-9 items-center rounded-control px-3.5 text-muted-foreground no-underline hover:text-foreground aria-[current]:hold aria-[current]:font-medium"
                >
                  {part}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="flex flex-col gap-12">
          <header>
            <h1 className="type-display">A copy next door</h1>
            <p className="type-lead mt-5 text-muted-foreground">
              Your server is in Virginia. Your reader is in Lisbon. This is how a page still opens before they
              notice.
            </p>
          </header>

          <section id="part-1" className="flex scroll-mt-24 flex-col gap-5">
            <h2 className="type-heading">The long way round</h2>
            <p className="type-body">
              Nothing travels faster than light, and light needs time to cross an ocean. Every request from
              Lisbon to Virginia and back spends about 180 milliseconds just moving. You can't write code that
              is fast enough to win that back.
            </p>
            <p className="type-body">
              So you shorten the trip. An{" "}
              <Term
                name="edge"
                definition="A small data center close to your readers. A provider runs hundreds of them, so there is nearly always one nearby."
              >
                edge
              </Term>{" "}
              keeps a copy of the page a few hundred kilometres from the reader and answers in your place.
            </p>
            <RequestPath className="mt-2" />
          </section>

          <section id="part-2" className="flex scroll-mt-24 flex-col gap-5">
            <h2 className="type-heading">What the edge keeps</h2>
            <p className="type-body">
              The edge only keeps what you allow. A page that is the same for everyone is safe to keep. A page
              with someone's name on it is not.
            </p>
            <Alert tone="warning" title="Never keep a page that belongs to one person">
              The next reader would see it. Send <code>Cache-Control: private</code> for anything behind a
              sign-in.
            </Alert>
          </section>

          <section id="part-3" className="flex scroll-mt-24 flex-col gap-5">
            <h2 className="type-heading">In code</h2>
            <p className="type-body">
              Eleven lines are enough. Press the marked ones to see what they are for.
            </p>
            <CodeBlock
              title="worker.js"
              code={worker}
              notes={{
                4: "Looks for a copy that this edge already has.",
                5: "There is one, so the trip ends here.",
                7: "No copy yet. This is the only line that travels to your server.",
                8: "Keeps a copy for the next reader. waitUntil means this one doesn't have to wait for it.",
              }}
            />
          </section>

          <section id="part-4" className="flex scroll-mt-24 flex-col gap-5">
            <h2 className="type-heading">Check yourself</h2>
            <Question
              onRight={() => {
                setPassed(true);
                toast.success("Lesson finished", { description: "Three to go." });
              }}
            />
          </section>

          <footer className="flex items-center justify-between gap-4 border-separator border-t pt-6">
            <Button variant="ghost" className="-ms-4">
              <ArrowLeft /> Distance
            </Button>
            <div className="flex items-center gap-2">
              <IconButton label="Save for later" icon={<Bookmark />} />
              <ButtonLink href="#expiry" size="lg" variant={passed ? "signal" : "default"}>
                Expiry <ArrowRight />
              </ButtonLink>
            </div>
          </footer>
        </article>
      </main>
      <Toaster />
    </div>
  );
}

const meta = {
  title: "Examples/Lesson",
  component: Lesson,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", theme: "dusk" },
} satisfies Meta<typeof Lesson>;
export default meta;

/** A page people read, try and answer. Large type, one column, and one thing to do at a time. */
export const Page: StoryObj<typeof meta> = { name: "Lesson" };

export const Test: StoryObj<typeof meta> = {
  tags: ["!dev"],
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Check" }));
    await expect(canvas.getByText("Choose an answer first. A guess is fine.")).toBeVisible();
    await userEvent.click(canvas.getByRole("radio", { name: /A thousand/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Check" }));
    await expect(canvas.getByText("Not quite")).toBeVisible();
    await userEvent.click(canvas.getByRole("radio", { name: /About one/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Check" }));
    await expect(canvas.getByText("Right")).toBeVisible();
    await expect(await within(canvasElement.ownerDocument.body).findByText("Lesson finished")).toBeVisible();
  },
};
