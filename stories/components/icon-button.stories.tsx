import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bold, Copy, Ellipsis, Italic, Link2, List, Pencil, Trash2 } from "lucide-react";
import { expect, fn, screen } from "storybook/test";
import { IconButton } from "@/components/ui";

const meta = {
  title: "Actions/IconButton",
  component: IconButton,
  args: { label: "Copy link", icon: <Copy />, shortcut: "mod+c", onClick: fn() },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Copy link" })).toHaveFocus();
    await expect(await screen.findByText("Copy link")).toBeVisible();
  },
};

/** Actions people repeat all day, in a place where text would not fit. */
export const Toolbar: Story = {
  render: () => (
    <div className="surface flex items-center gap-0.5 p-1.5" role="toolbar" aria-label="Formatting">
      <IconButton size="sm" label="Bold" icon={<Bold />} shortcut="mod+b" />
      <IconButton size="sm" label="Italic" icon={<Italic />} shortcut="mod+i" />
      <IconButton size="sm" label="Link" icon={<Link2 />} shortcut="mod+k" />
      <IconButton size="sm" label="List" icon={<List />} />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex gap-3">
      <IconButton label="More" icon={<Ellipsis />} />
      <IconButton label="Edit" icon={<Pencil />} variant="outline" />
      <IconButton label="Duplicate" icon={<Copy />} variant="secondary" />
      <IconButton label="Delete" icon={<Trash2 />} variant="destructive" />
    </div>
  ),
};
