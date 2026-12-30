import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline } from "@/components/ui";

const meta = {
  title: "Display/Timeline",
  component: Timeline,
  args: {
    className: "w-[min(28rem,88vw)]",
    items: [
      {
        time: "03:12",
        tone: "signal",
        title: "Rolling back to 7e90b1",
        description: "4 of 12 machines done",
      },
      { time: "03:09", title: "Inés took the incident" },
      {
        time: "03:04",
        tone: "destructive",
        title: "Checkout stopped taking payments",
        description: "Error rate at 31%",
      },
      { time: "02:58", tone: "neutral", title: "Deploy 8f2c1a finished" },
    ],
  },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Timeline>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
