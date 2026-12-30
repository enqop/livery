import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { Card, CardContent, LineChart } from "@/components/ui";

const x = Array.from(
  { length: 25 },
  (_, index) => `${14 + Math.floor(index / 12)}:${String((index % 12) * 5).padStart(2, "0")}`,
);
const p95 = [
  182, 178, 190, 185, 181, 194, 188, 183, 197, 190, 186, 192, 201, 260, 410, 640, 890, 1020, 980, 760, 520,
  340, 240, 205, 192,
];

const meta = {
  title: "Display/LineChart",
  component: LineChart,
  args: {
    label: "Response time in ms",
    x,
    series: [{ name: "p95", values: p95 }],
    limit: { value: 500, label: "Objective" },
    events: [{ at: 13, label: "Deploy 8f2c1a" }],
  },
  argTypes: {
    x: { control: false },
    series: { control: false },
    format: { control: false },
    events: { control: false },
  },
  decorators: [
    (Story) => (
      <Card className="w-[min(46rem,90vw)]">
        <CardContent>
          <Story />
        </CardContent>
      </Card>
    ),
  ],
} satisfies Meta<typeof LineChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    const plot = canvas.getByRole("slider", { name: "Response time in ms" });
    await userEvent.tab();
    await expect(plot).toHaveFocus();
    await userEvent.keyboard("{Home}{ArrowRight}");
    await expect(plot).toHaveAttribute("aria-valuetext", "14:05: p95 178");
    await expect(canvas.getAllByRole("row")).toHaveLength(x.length + 1);
  },
};

/** The colours stay apart for colour-blind readers, and the names are written out too. */
export const SeveralSeries: Story = {
  args: {
    label: "Requests per second",
    limit: undefined,
    events: [],
    series: [
      { name: "Frankfurt", values: p95.map((_, i) => Math.round(420 + Math.sin(i / 3) * 60 + i * 4)) },
      { name: "Virginia", values: p95.map((_, i) => Math.round(310 + Math.cos(i / 4) * 50 - i * 2)) },
      { name: "São Paulo", values: p95.map((_, i) => Math.round(150 + Math.sin(i / 2) * 30)) },
      {
        name: "Tokyo",
        values: p95.map((_, i) => (i > 9 && i < 13 ? null : Math.round(230 + Math.sin(i / 5) * 40))),
      },
      { name: "Sydney", values: p95.map((_, i) => Math.round(70 + Math.cos(i / 2) * 18)) },
    ],
  },
};
