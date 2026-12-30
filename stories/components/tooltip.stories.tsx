import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { Button, Tooltip } from "@/components/ui";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  args: { label: "Runs the tests first", shortcut: "mod+enter", children: <Button>Deploy</Button> },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ userEvent }) => {
    await userEvent.tab();
    const tip = await screen.findByText("Runs the tests first");
    await expect(tip).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByText("Runs the tests first")).toBeNull());
  },
};
