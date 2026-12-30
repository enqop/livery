import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect } from "storybook/test";
import { Slider } from "@/components/ui";

const meta = {
  title: "Forms/Slider",
  component: Slider,
  args: {
    label: "Playback speed",
    defaultValue: 1,
    min: 0.5,
    max: 2,
    step: 0.25,
    format: (value) => `${value}×`,
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("slider")).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

/** The effect follows the thumb. */
export const LiveEffect: Story = {
  render: function TextSize() {
    const [size, setSize] = React.useState(18);
    return (
      <div className="flex flex-col gap-5">
        <Slider
          label="Text size"
          value={size}
          onValueChange={setSize}
          min={14}
          max={28}
          format={(v) => `${v} px`}
        />
        <p style={{ fontSize: size }} className="leading-relaxed">
          Read at the size that suits you.
        </p>
      </div>
    );
  },
};
