import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Progress } from "@/components/ui";

const meta = {
  title: "Feedback/Progress",
  component: Progress,
  args: { label: "Uploading 3 files", value: 62, className: "w-80" },
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar", { name: "Uploading 3 files" })).toHaveAttribute(
      "aria-valuenow",
      "62",
    );
  },
};

export const UnknownLength: Story = { args: { label: "Connecting", value: null } };

export const Counted: Story = {
  args: { label: "Lessons", value: 7, max: 12, format: (value) => `${value} of 12` },
};
