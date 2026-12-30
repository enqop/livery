import type { Meta, StoryObj } from "@storybook/react-vite";
import { EnqopMark, EnqopWordmark } from "@/components/ui";

const meta = {
  title: "Brand/Logo",
  component: EnqopWordmark,
  subcomponents: { EnqopMark },
} satisfies Meta<typeof EnqopWordmark>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { className: "h-20" } };

export const Mark: Story = {
  render: () => (
    <div className="flex items-end gap-8">
      <EnqopMark className="size-28" />
      <EnqopMark className="size-12" />
      <EnqopMark className="size-6" />
      <EnqopMark className="size-4" />
    </div>
  ),
};
