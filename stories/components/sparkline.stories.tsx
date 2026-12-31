import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkline } from "@/components/ui";

const meta = {
  title: "Display/Sparkline",
  component: Sparkline,
  args: {
    values: [40, 44, 41, 52, 60, 58, 71, 96, 120],
    label: "Requests over the last hour, rising from 40 to 120",
    className: "w-56",
  },
} satisfies Meta<typeof Sparkline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
