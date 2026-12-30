import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlignCenter, AlignLeft, AlignRight, Columns3, List } from "lucide-react";
import { expect, fn } from "storybook/test";
import { ToggleGroup } from "@/components/ui";

const meta = {
  title: "Forms/ToggleGroup",
  component: ToggleGroup,
  args: {
    label: "Period",
    defaultValue: "week",
    items: [
      { value: "day", label: "Day" },
      { value: "week", label: "Week" },
      { value: "month", label: "Month" },
    ],
    onValueChange: fn(),
  },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof ToggleGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Month" }));
    await expect(args.onValueChange).toHaveBeenCalledWith("month");
    await userEvent.click(canvas.getByRole("button", { name: "Month" }));
    await expect(canvas.getByRole("button", { name: "Month" })).toHaveAttribute("aria-pressed", "true");
  },
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <ToggleGroup
        label="View"
        defaultValue="list"
        items={[
          { value: "list", label: "List", icon: <List /> },
          { value: "board", label: "Board", icon: <Columns3 /> },
        ]}
      />
      <ToggleGroup
        label="Alignment"
        size="sm"
        defaultValue="left"
        items={[
          { value: "left", label: "Left", icon: <AlignLeft />, hideLabel: true },
          { value: "center", label: "Center", icon: <AlignCenter />, hideLabel: true },
          { value: "right", label: "Right", icon: <AlignRight />, hideLabel: true },
        ]}
      />
    </div>
  ),
};
