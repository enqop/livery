import type { Meta, StoryObj } from "@storybook/react-vite";
import { Lock, Plus } from "lucide-react";
import { expect } from "storybook/test";
import { Folder, IconButton } from "@/components/ui";
import { Cover } from "../examples/parts/covers";

const meta = {
  title: "Display/Folder",
  component: Folder,
  args: {
    name: "Field studies",
    items: [
      { label: "Ridge, 6:04", media: <Cover name="dunes" /> },
      { label: "Low water", media: <Cover name="tide" /> },
      { label: "Orchard rows", media: <Cover name="orchard" /> },
      { label: "First snow", media: <Cover name="snow" /> },
    ],
    action: <IconButton label="Add to Field studies" icon={<Plus />} variant="default" size="sm" />,
  },
  argTypes: { items: { control: false }, action: { control: false }, open: { control: false } },
  decorators: [
    (Story) => (
      <div className="p-12">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Folder>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const front = canvas.getByRole("button", { name: /Field studies 4 items/ });
    await userEvent.click(front);
    await expect(front).toHaveAttribute("aria-expanded", "true");
  },
};

/** Three beside each other. A paper with an `href` is a link. */
export const Several: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-14">
      <Folder {...args} defaultOpen />
      <Folder
        name="Proofs"
        note="Locked until Friday"
        items={[
          { label: "Spread 12", media: <Cover name="signal" />, href: "#spread-12" },
          { label: "Spread 14", media: <Cover name="snow" />, href: "#spread-14" },
        ]}
        action={<IconButton label="Unlock Proofs" icon={<Lock />} variant="outline" size="sm" />}
      />
      <Folder
        name="Night reels"
        items={[
          { label: "Neon rain", media: <Cover name="night" /> },
          { label: "Harbour lights", media: <Cover name="dusk" /> },
          { label: "Last tram", media: <Cover name="signal" /> },
        ]}
      />
    </div>
  ),
};
