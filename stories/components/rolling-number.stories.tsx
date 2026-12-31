import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect } from "storybook/test";
import { Button, RollingNumber } from "@/components/ui";

const meta = {
  title: "Display/RollingNumber",
  component: RollingNumber,
  args: { value: 18240, className: "type-display" },
  argTypes: { format: { control: false } },
} satisfies Meta<typeof RollingNumber>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Only the digits that change move. A screen reader hears the number, not the digits. */
export const Changing: Story = {
  render: function Counter() {
    const [seats, setSeats] = React.useState(8);
    const price = seats * 12;
    return (
      <div className="flex w-72 flex-col gap-5">
        <p className="type-display" data-testid="price">
          <RollingNumber value={price} format={(value) => `$${value.toLocaleString("en-US")}`} />
        </p>
        <div className="flex gap-2.5">
          <Button variant="outline" onClick={() => setSeats((n) => Math.max(1, n - 1))}>
            One seat less
          </Button>
          <Button onClick={() => setSeats((n) => n + 1)}>One more</Button>
        </div>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One more" }));
    await expect(canvas.getByText("$108")).toBeInTheDocument();
  },
};
