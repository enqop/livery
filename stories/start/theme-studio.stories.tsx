import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, waitFor, within } from "storybook/test";
import { readMade, ThemeStudio } from "@/components/studio";
import { ToggleGroup } from "@/components/ui";
import billing from "../examples/billing.stories";
import controlRoom from "../examples/control-room.stories";
import lesson from "../examples/lesson.stories";
import operations from "../examples/operations.stories";
import portfolio from "../examples/portfolio.stories";
import { Specimen } from "./specimen";

function Parts() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 pt-8 pb-24 max-lg:pt-20 sm:px-8">
      <Specimen />
    </main>
  );
}

const scenes: Record<string, { label: string; Scene: React.ComponentType }> = {
  parts: { label: "Parts", Scene: Parts },
  billing: { label: "Billing", Scene: billing.component },
  operations: { label: "Operations", Scene: operations.component },
  portfolio: { label: "Portfolio", Scene: portfolio.component },
  lesson: { label: "Lesson", Scene: lesson.component },
  room: { label: "Control room", Scene: controlRoom.component },
};

function StudioPage() {
  const [scene, setScene] = React.useState("parts");
  const { Scene } = scenes[scene] as (typeof scenes)[string];
  return (
    <>
      <Scene key={scene} />
      <div className="fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 max-lg:top-3 max-lg:bottom-auto lg:end-83">
        <div className="frosted max-w-full rounded-control border bg-popover shadow-overlay">
          <ToggleGroup
            label="Scene"
            size="sm"
            className="bg-transparent"
            value={scene}
            onValueChange={setScene}
            items={Object.entries(scenes).map(([value, { label }]) => ({ value, label }))}
          />
        </div>
      </div>
      <ThemeStudio defaultOpen />
    </>
  );
}

const meta = {
  title: "Start/Theme studio",
  component: StudioPage,
  tags: ["!autodocs", "!manifest"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof StudioPage>;
export default meta;

/** The same panel an app gets from `@/components/studio`, on a few whole pages. */
export const Studio: StoryObj<typeof meta> = { name: "Theme studio" };

export const Test: StoryObj<typeof meta> = {
  tags: ["!dev"],
  play: async ({ canvasElement, userEvent }) => {
    const root = document.documentElement;
    // The scenes behind it have buttons with the same names.
    const canvas = within(canvasElement.querySelector<HTMLElement>(".enqop-panel") ?? canvasElement);
    // Any theme but the one that is on the page.
    const other = root.dataset.theme === "relay" ? "dusk" : "relay";
    localStorage.removeItem("enqop-studio");
    await userEvent.click(canvas.getByRole("button", { name: other }));
    await waitFor(() => expect(canvas.getByLabelText("Name of the theme")).toHaveValue(other));
    await waitFor(() => expect(root.dataset.theme).toBe("studio"));

    await userEvent.click(canvas.getByRole("button", { name: "Surprise me" }));
    await waitFor(() => expect(readMade()?.name).not.toBe(other));
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await waitFor(() => expect(readMade()?.name).toBe(other));

    await userEvent.click(canvas.getByRole("button", { name: "Take it home" }));
    await expect(await canvas.findByText("Copy the command")).toBeVisible();
    localStorage.removeItem("enqop-studio");
  },
};
