import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@/components/ui";

const meta = {
  title: "Display/Badge",
  component: Badge,
  args: { children: "Draft" },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2.5">
      <Badge>Draft</Badge>
      <Badge tone="signal">Live now</Badge>
      <Badge tone="success">Paid</Badge>
      <Badge tone="warning">Expires soon</Badge>
      <Badge tone="info">In review</Badge>
      <Badge tone="destructive">Failed</Badge>
    </div>
  ),
};

/** For states that change by themselves. */
export const WithDot: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2.5">
      <Badge tone="success" dot>
        Healthy
      </Badge>
      <Badge tone="warning" dot>
        Degraded
      </Badge>
      <Badge tone="destructive" dot>
        Down
      </Badge>
    </div>
  ),
};
