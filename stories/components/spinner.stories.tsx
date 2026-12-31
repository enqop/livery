import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "@/components/ui";

const meta = {
  title: "Feedback/Spinner",
  component: Spinner,
  args: { label: "Loading results" },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { className: "size-10" } };

/** It takes the size and the colour of the text. */
export const WithText: Story = {
  render: () => (
    <p role="status" className="flex items-center gap-2.5 text-muted-foreground">
      <Spinner label={null} /> Looking for a free machine
    </p>
  ),
};
