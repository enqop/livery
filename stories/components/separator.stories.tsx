import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "@/components/ui";

const meta = { title: "Display/Separator", component: Separator } satisfies Meta<typeof Separator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-72">
      <p>Three lessons left</p>
      <Separator {...args} className="my-4" />
      <p>About 25 minutes</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="type-small flex h-5 items-center gap-3">
      <span>main</span>
      <Separator orientation="vertical" />
      <span>8f2c1a</span>
      <Separator orientation="vertical" />
      <span>41 s</span>
    </div>
  ),
};
