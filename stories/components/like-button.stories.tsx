import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bookmark, Star } from "lucide-react";
import { expect } from "storybook/test";
import { LikeButton } from "@/components/ui";

const meta = {
  title: "Actions/LikeButton",
  component: LikeButton,
  args: { label: "Like this lesson" },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof LikeButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
    await expect(canvas.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  },
};

/** Any icon that looks right when it is filled. */
export const Icons: Story = {
  render: () => (
    <div className="flex gap-3">
      <LikeButton label="Star this project" icon={<Star />} className="data-pressed:text-warning" />
      <LikeButton label="Keep this page" icon={<Bookmark />} className="data-pressed:text-signal" />
    </div>
  ),
};
