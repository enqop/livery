import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Switch } from "@/components/ui";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  args: { label: "Deploy previews", description: "A site for every pull request.", onCheckedChange: fn() },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole("switch", { name: "Deploy previews" });
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await expect(control).toBeChecked();
  },
};

/** Put the switches at the far side when there are several, so they line up. */
export const Settings: Story = {
  render: () => (
    <div className="surface w-[min(28rem,88vw)] divide-y divide-separator px-5 *:py-4">
      <Switch
        position="end"
        defaultChecked
        label="Email alerts"
        description="When a check fails twice in a row."
      />
      <Switch position="end" label="Phone calls" description="Only for the person on call." />
      <Switch position="end" disabled label="Slack messages" description="Connect Slack to turn this on." />
    </div>
  ),
};
