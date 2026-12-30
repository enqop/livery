import type { Meta, StoryObj } from "@storybook/react-vite";
import { Copy, Send } from "lucide-react";
import { expect, waitFor } from "storybook/test";
import { ActionButton } from "@/components/ui";

const later = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const meta = {
  title: "Actions/ActionButton",
  component: ActionButton,
  args: {
    onAction: () => later(600),
    done: "Copied",
    children: (
      <>
        <Copy /> Copy code
      </>
    ),
  },
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof ActionButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button"));
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Copied"), { timeout: 3000 });
  },
};

/** When the promise fails, the button says so and can be pressed again. */
export const Failed: Story = {
  args: {
    onAction: () => later(500).then(() => Promise.reject(new Error("Offline"))),
    done: "Sent",
    failed: "Not sent",
    variant: "outline",
    children: (
      <>
        <Send /> Send
      </>
    ),
  },
};
