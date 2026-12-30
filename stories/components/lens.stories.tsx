import type { Meta, StoryObj } from "@storybook/react-vite";
import { Lens } from "@/components/ui";
import { Coast } from "../examples/parts/coast";

const meta = {
  title: "Display/Lens",
  component: Lens,
  args: { size: 132 },
  argTypes: { at: { control: false } },
} satisfies Meta<typeof Lens>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Drag it. The picture is only there to be looked at. */
export const Playground: Story = {
  render: (args) => (
    <div className="surface relative h-72 w-[min(30rem,88vw)] overflow-clip">
      <Coast className="absolute inset-0 size-full" />
      <Lens {...args} />
    </div>
  ),
};
