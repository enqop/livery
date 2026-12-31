import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { Term } from "@/components/ui";

const meta = {
  title: "Overlays/Term",
  component: Term,
  args: {
    children: "containers",
    name: "container",
    definition:
      "A program packed together with everything it needs, so it runs the same way on every machine.",
  },
  render: (args) => (
    <p className="type-body w-[min(30rem,86vw)]">
      Most teams stopped installing programs on servers by hand. They ship <Term {...args} /> instead, and let
      the platform decide where each one runs.
    </p>
  ),
} satisfies Meta<typeof Term>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("button", { name: "containers" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.getByText(/packed together/)).toBeVisible());
  },
};
