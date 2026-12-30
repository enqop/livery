import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, fireEvent } from "storybook/test";
import { Scrubber } from "@/components/ui";

const meta = {
  title: "Forms/Scrubber",
  component: Scrubber,
  args: { label: "Position in the day", value: 38 },
  argTypes: { levels: { control: false }, format: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-[min(26rem,88vw)]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Scrubber>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Ruler(args) {
    const [value, setValue] = React.useState(args.value);
    return <Scrubber {...args} value={value} onValueChange={setValue} />;
  },
};

const levels = Array.from({ length: 56 }, (_, i) =>
  Math.abs(Math.sin(i * 0.42) * 0.5 + Math.sin(i * 1.7) * 0.3 + Math.sin(i * 0.09) * 0.2),
);
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** With `levels` it shows a sound. */
export const Recording: Story = {
  render: function Recording() {
    const [value, setValue] = React.useState(74);
    return (
      <div className="flex flex-col gap-2">
        <Scrubber
          label="Position in the recording"
          value={value}
          onValueChange={setValue}
          max={192}
          levels={levels}
          format={clock}
        />
        <p className="type-caption flex justify-between text-muted-foreground">
          <span>{clock(value)}</span>
          <span>{clock(192)}</span>
        </p>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await fireEvent.change(canvas.getByRole("slider"), { target: { value: "75" } });
    await expect(canvas.getByRole("slider")).toHaveAttribute("aria-valuetext", "1:15");
  },
};
