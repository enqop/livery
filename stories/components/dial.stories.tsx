import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, fireEvent } from "storybook/test";
import { Dial } from "@/components/ui";

const meta = {
  title: "Display/Dial",
  component: Dial,
  args: { label: "Focus today", value: 72, caption: "of the day in focus" },
  argTypes: { caption: { control: "text" } },
} satisfies Meta<typeof Dial>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** With `onValueChange` the end of the ring can be dragged, and the arrow keys work. */
export const Control: Story = {
  render: function Temperature() {
    const [value, setValue] = React.useState(21);
    return (
      <Dial
        label="Temperature"
        value={value}
        onValueChange={setValue}
        min={10}
        max={30}
        step={0.5}
        unit="°"
        caption={value > 24 ? "Warm" : value < 17 ? "Cool" : "Comfortable"}
        className="w-60"
      />
    );
  },
  play: async ({ canvas }) => {
    await fireEvent.change(canvas.getByRole("slider"), { target: { value: "21.5" } });
    await expect(canvas.getByRole("slider")).toHaveAttribute("aria-valuetext", "21.5°");
  },
};

/** A metal knob, for a value people set by hand. The mark on it is what they turn. */
export const Knob: Story = {
  render: function Heating() {
    const [value, setValue] = React.useState(21);
    return (
      <Dial
        look="knob"
        label="Heating"
        value={value}
        onValueChange={setValue}
        min={10}
        max={30}
        unit="°"
        caption="Living room"
        className="w-64"
      />
    );
  },
  play: async ({ canvas }) => {
    await fireEvent.change(canvas.getByRole("slider"), { target: { value: "26" } });
    await expect(canvas.getByRole("slider")).toHaveAttribute("aria-valuetext", "26°");
  },
};
