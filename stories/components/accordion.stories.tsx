import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Accordion } from "@/components/ui";

const meta = {
  title: "Navigation/Accordion",
  component: Accordion,
  args: {
    className: "w-[min(36rem,88vw)]",
    defaultValue: ["cancel"],
    items: [
      {
        value: "cancel",
        title: "Can I cancel at any time?",
        content: "Yes. You keep access until the end of the month you paid for, and we don't ask why.",
      },
      {
        value: "team",
        title: "Can I share it with my team?",
        content:
          "A plan is for one person. For three people or more, a team plan costs less for each of you.",
      },
      {
        value: "offline",
        title: "Do lessons work offline?",
        content: "Reading does. Exercises run on our machines, so they need a connection.",
      },
    ],
  },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("button", { name: "Do lessons work offline?" });
    await expect(title).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(title);
    await expect(title).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(/Exercises run/)).toBeVisible();
  },
};

/** Opening one closes the other. */
export const OneAtATime: Story = { args: { multiple: false } };
