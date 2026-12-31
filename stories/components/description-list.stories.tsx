import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, DescriptionList } from "@/components/ui";

const meta = {
  title: "Display/DescriptionList",
  component: DescriptionList,
  args: {
    className: "w-[min(26rem,88vw)]",
    items: [
      { term: "Plan", description: "Pro" },
      { term: "Renews", description: "4 April 2027" },
      { term: "Seats", description: "6 of 10" },
      { term: "Status", description: <Badge tone="success">Active</Badge> },
    ],
  },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof DescriptionList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Stacked: Story = { args: { layout: "stacked", className: "w-[min(38rem,88vw)]" } };
