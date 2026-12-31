import { Unstyled } from "@storybook/addon-docs/blocks";
import { Minimize2, RotateCcw } from "lucide-react";
import * as React from "react";
import { Avatar, Button, Card, RollingNumber, withTransition } from "@/components/ui";
import { useLook } from "./look";
import { MotionCurve } from "./motion-curve";

const letters = [
  ["Inés Duarte", "The tide tables are wrong again"],
  ["Yuki Mori", "Two boats for Saturday"],
  ["Tomas Weller", "Who has the key to the shed?"],
] as const;

function Stage({ title, about, children }: React.PropsWithChildren<{ title: string; about: string }>) {
  return (
    <Card className="min-h-80 p-6">
      <h2 className="type-subheading">{title}</h2>
      <p className="mt-1 text-muted-foreground">{about}</p>
      <div className="mt-6 flex min-h-0 flex-1 flex-col">{children}</div>
    </Card>
  );
}

function Arriving() {
  const [turn, setTurn] = React.useState(0);
  return (
    <>
      <ul key={turn} className="enter-list flex flex-1 flex-col gap-3">
        {letters.map(([name, text]) => (
          <li key={name} className="flex items-center gap-3">
            <Avatar name={name} />
            <span className="min-w-0">
              <span className="type-label block">{name}</span>
              <span className="block truncate text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <Button variant="outline" className="mt-5 self-start" onClick={() => setTurn(turn + 1)}>
        <RotateCcw /> Once more
      </Button>
    </>
  );
}

function Opening() {
  const [open, setOpen] = React.useState(false);
  const toggle = () => withTransition(() => setOpen(!open));
  const cover = "bg-[radial-gradient(circle_at_30%_25%,var(--grip),var(--signal)_60%,var(--primary))]";
  return open ? (
    <div className="flex flex-1 flex-col gap-4">
      <div
        className={`min-h-36 flex-1 rounded-surface ${cover}`}
        style={{ viewTransitionName: "stage-cover" }}
      />
      <div className="flex items-center justify-between gap-4">
        <span className="type-heading" style={{ viewTransitionName: "stage-title" }}>
          Low Water
        </span>
        <Button variant="outline" onClick={toggle}>
          <Minimize2 /> Close
        </Button>
      </div>
    </div>
  ) : (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className={`size-16 rounded-field ${cover}`} style={{ viewTransitionName: "stage-cover" }} />
        <span className="type-heading" style={{ viewTransitionName: "stage-title" }}>
          Low Water
        </span>
      </div>
      <Button className="self-start" onClick={toggle}>
        Open the album
      </Button>
    </div>
  );
}

function Rolling() {
  const [total, setTotal] = React.useState(1284);
  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      <p className="type-display">
        <RollingNumber value={total} />
      </p>
      <Button className="self-start" onClick={() => setTotal((now) => (now * 7 + 389) % 9000)}>
        Count again
      </Button>
    </div>
  );
}

/** What the guide describes, to press. It moves the way the current theme does. */
export function MotionStage() {
  const look = useLook();
  return (
    <Unstyled>
      <p className="type-body measure mt-4">
        Press these, then change the theme in the toolbar and press again. The same classes move in another
        way.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <Stage title="How this theme settles" about="Slowed down, so you can see it.">
          <div className="h-48">
            <MotionCurve look={look} />
          </div>
        </Stage>
        <Stage title="One after another" about="enter-list">
          <Arriving />
        </Stage>
        <Stage title="One view becomes the next" about="withTransition">
          <Opening />
        </Stage>
        <Stage title="Only what is different" about="RollingNumber">
          <Rolling />
        </Stage>
      </div>
    </Unstyled>
  );
}
