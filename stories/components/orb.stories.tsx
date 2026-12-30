import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect } from "storybook/test";
import { Orb, type OrbState, ToggleGroup } from "@/components/ui";

const meta = {
  title: "Feedback/Orb",
  component: Orb,
  args: { state: "reading", label: "Reading the brief" },
} satisfies Meta<typeof Orb>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const states: OrbState[] = ["thinking", "reading", "searching", "writing", "listening"];

/** The dots flow from one kind of work to the next. */
export const States: Story = {
  render: function States() {
    const [state, setState] = React.useState<OrbState>("thinking");
    return (
      <div className="flex flex-col items-center gap-8">
        <Orb state={state} size={200} className="type-heading flex-col gap-4" />
        <ToggleGroup
          label="State"
          value={state}
          onValueChange={(next) => setState(next as OrbState)}
          items={states.map((one) => ({ value: one, label: one.charAt(0).toUpperCase() + one.slice(1) }))}
        />
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Writing" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Writing");
  },
};

/** In a line of text, at the size of an icon. */
export const Small: Story = {
  render: () => (
    <p className="surface flex items-center gap-3 px-4 py-2.5">
      <Orb state="searching" size={24} label="Searching your library" />
    </p>
  ),
};
