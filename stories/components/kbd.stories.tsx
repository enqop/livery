import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd } from "@/components/ui";

const meta = {
  title: "Display/Kbd",
  component: Kbd,
  args: { keys: "mod+k" },
} satisfies Meta<typeof Kbd>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const InText: Story = {
  render: () => (
    <p>
      Press <Kbd keys="mod+shift+p" /> to open the palette, then <Kbd keys="up" /> <Kbd keys="down" /> to move
      and <Kbd keys="enter" /> to choose.
    </p>
  ),
};
