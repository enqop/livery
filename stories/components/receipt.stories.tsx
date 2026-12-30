import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, waitFor } from "storybook/test";
import { Button, Receipt } from "@/components/ui";

const meta = {
  title: "Display/Receipt",
  component: Receipt,
  args: {
    title: "Night Kitchen",
    note: "Table 9, 22:14",
    lines: [
      { count: 2, label: "Miso ramen", amount: "28.00" },
      { count: 1, label: "Gyoza, six", amount: "8.50" },
      { count: 2, label: "Yuzu soda", amount: "9.00" },
      { count: 1, label: "Black sesame ice", amount: "4.00" },
    ],
    total: "49.50",
    code: "NK-2214-09",
  },
  argTypes: { lines: { control: false } },
} satisfies Meta<typeof Receipt>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** With `onTake` the paper can be pulled off, or torn off with the button. */
export const Tear: Story = {
  render: function Printer(args) {
    const [there, setThere] = React.useState(true);
    return (
      <div className="flex min-h-120 flex-col items-center">
        {there ? (
          <Receipt {...args} onTake={() => setThere(false)} />
        ) : (
          <Button onClick={() => setThere(true)}>Print another</Button>
        )}
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Tear it off" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: "Print another" })).toBeVisible(), {
      timeout: 4000,
    });
  },
};
