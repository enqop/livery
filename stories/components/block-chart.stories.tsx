import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect } from "storybook/test";
import { BlockChart, Button, Card, CardContent } from "@/components/ui";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 12 }, (_, index) => `${String(index * 2).padStart(2, "0")}:00`);
const visits = days.map((_, day) =>
  hours.map((_, slot) => {
    const work = Math.exp(-((slot - 5) ** 2) / 5) * (day < 5 ? 640 : 170);
    const evening = Math.exp(-((slot - 10) ** 2) / 2) * (day < 5 ? 260 : 480);
    return Math.round(24 + work + evening + ((day * 37 + slot * 53) % 70));
  }),
);

const meta = {
  title: "Display/BlockChart",
  component: BlockChart,
  args: { label: "Visits by day and hour", rows: days, columns: hours, values: visits },
  argTypes: {
    rows: { control: false },
    columns: { control: false },
    values: { control: false },
    format: { control: false },
  },
  decorators: [
    (Story) => (
      <Card className="w-[min(44rem,92vw)]">
        <CardContent>
          <Story />
        </CardContent>
      </Card>
    ),
  ],
} satisfies Meta<typeof BlockChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const plot = canvas.getByRole("slider", { name: "Visits by day and hour" });
    await userEvent.tab();
    await expect(plot).toHaveFocus();
    await userEvent.keyboard("{Home}{ArrowRight}");
    await expect(plot).toHaveAttribute("aria-valuetext", expect.stringMatching(/, 02:00: \d+$/));
    await userEvent.keyboard("{Escape}");
    await expect(canvas.getAllByRole("row")).toHaveLength(days.length + 1);
  },
};

/** Blocks above the limit turn red. When the numbers change, the blocks rise and sink. */
export const Limit: Story = {
  render: function Machines() {
    const [fixed, setFixed] = React.useState(false);
    return (
      <div className="flex flex-col items-start gap-4">
        <BlockChart
          className="w-full"
          label="Failed requests by zone and machine"
          rows={["Zone A", "Zone B", "Zone C"]}
          columns={["01", "02", "03", "04", "05", "06"]}
          values={[
            fixed ? [1, 0, 2, 1, 0, 1] : [31, 28, 34, 2, 1, 1],
            fixed ? [0, 1, 1, 0, 2, 0] : [1, 26, 38, 30, 0, 2],
            [1, 0, 2, 1, 1, 0],
          ]}
          max={40}
          limit={{ value: 10, label: "the limit of" }}
          format={(value) => `${value}%`}
        />
        <Button onClick={() => setFixed(!fixed)}>{fixed ? "Break it again" : "Roll back"}</Button>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/^6 of 18 above/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Roll back" }));
    await expect(canvas.getByText(/^0 of 18 above/)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Break it again" }));
  },
};
