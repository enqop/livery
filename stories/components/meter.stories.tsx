import type { Meta, StoryObj } from "@storybook/react-vite";
import { Meter } from "@/components/ui";

const meta = {
  title: "Feedback/Meter",
  component: Meter,
  args: { label: "Disk", value: 64, limit: 90, className: "w-80" },
} satisfies Meta<typeof Meter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const PastTheLimit: Story = { args: { value: 94 } };
/** Here a low number is the problem. */
export const BelowTheLimit: Story = {
  args: { label: "Error budget left", value: 12, limit: 20, danger: "below" },
};
