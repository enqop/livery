import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardContent, Meter, Sparkline, Stat } from "@/components/ui";

const meta = {
  title: "Display/Stat",
  component: Stat,
  args: {
    label: "Median response",
    value: "84",
    unit: "ms",
    change: "-12%",
    trend: "good",
    note: "since last week",
  },
  argTypes: { chart: { control: false } },
} satisfies Meta<typeof Stat>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** The numbers someone opens this page to check, side by side. */
export const Row: Story = {
  render: () => (
    <Card className="w-[min(56rem,92vw)]">
      <CardContent className="grid gap-x-10 gap-y-8 sm:grid-cols-3">
        <Stat
          label="Readers this week"
          value="18,240"
          change="+9%"
          trend="good"
          note="than the week before"
          chart={
            <Sparkline
              values={[11, 12, 12, 14, 13, 16, 18]}
              label="Readers per week, rising from 11,000 to 18,240"
            />
          }
        />
        <Stat
          label="Failed payments"
          value="37"
          change="+14"
          trend="bad"
          note="than yesterday"
          chart={
            <Sparkline
              values={[9, 12, 8, 14, 11, 23, 37]}
              label="Failed payments per day, rising from 9 to 37"
            />
          }
        />
        <Stat
          label="Storage"
          value="68"
          unit="GB"
          note="full in about 40 days"
          chart={<Meter hideLabel label="Storage used" value={68} limit={90} />}
        />
      </CardContent>
    </Card>
  ),
};
