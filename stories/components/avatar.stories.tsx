import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "@/components/ui";

const meta = {
  title: "Display/Avatar",
  component: Avatar,
  args: { name: "Ada Lovelace" },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar name="Inés Duarte" size="sm" />
      <Avatar name="Yuki Mori" />
      <Avatar name="Sam Okafor" size="lg" />
    </div>
  ),
};

/** With the name beside it, the avatar is decoration. */
export const WithName: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar name="Inés Duarte" decorative />
      <div>
        <p className="type-label">Inés Duarte</p>
        <p className="type-caption text-muted-foreground">Platform</p>
      </div>
    </div>
  ),
};
