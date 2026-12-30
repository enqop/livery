import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, Button } from "@/components/ui";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  args: {
    tone: "warning",
    title: "Your card expires this month",
    children: "Add a new one before 30 April to keep your projects online.",
    action: (
      <Button size="sm" variant="outline">
        Update card
      </Button>
    ),
    className: "w-[min(38rem,90vw)]",
  },
  argTypes: { action: { control: false }, icon: { control: false } },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="flex w-[min(38rem,90vw)] flex-col gap-3">
      <Alert title="Backups run at 04:00 from today on" />
      <Alert tone="success" title="Your domain is connected">
        It can take an hour until everyone sees it.
      </Alert>
      <Alert tone="warning" title="You have used 90% of your build minutes" />
      <Alert tone="destructive" title="The last three payments failed">
        The bank refused the card ending in 4410.
      </Alert>
    </div>
  ),
};
