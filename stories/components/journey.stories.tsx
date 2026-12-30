import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plane } from "lucide-react";
import * as React from "react";
import { expect, fireEvent } from "storybook/test";
import { Journey } from "@/components/ui";

const meta = {
  title: "Display/Journey",
  component: Journey,
  args: {
    label: "Flight to Tokyo",
    from: { name: "LIS", note: "Lisbon" },
    to: { name: "HND", note: "Tokyo" },
    value: 38,
    figure: "7h 55m",
    caption: "until landing",
    icon: <Plane className="rotate-45 fill-current" />,
  },
  argTypes: { icon: { control: false }, figure: { control: "text" }, caption: { control: "text" } },
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Journey>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** With `onValueChange` people can move along the way. */
export const Control: Story = {
  render: function Flight(args) {
    const [way, setWay] = React.useState(38);
    const left = Math.round((1 - way / 100) * 770);
    return (
      <Journey
        {...args}
        value={way}
        onValueChange={setWay}
        figure={`${Math.floor(left / 60)}h ${String(left % 60).padStart(2, "0")}m`}
      />
    );
  },
  play: async ({ canvas }) => {
    await fireEvent.change(canvas.getByRole("slider"), { target: { value: "100" } });
    await expect(canvas.getByText("0h 00m")).toBeVisible();
  },
};
