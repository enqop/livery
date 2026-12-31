import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Glass } from "@/components/ui";
import { Coast } from "../examples/parts/coast";

const meta = {
  title: "Display/Glass",
  component: Glass,
  args: { kind: "frosted", ink: "start" },
  render: (args) => (
    <div className="relative flex min-h-96 w-[min(100vw-2rem,46rem)] items-center overflow-clip rounded-surface p-8">
      <Coast className="absolute inset-0 size-full" />
      <Glass {...args} className="flex min-h-72 w-full max-w-lg flex-col justify-between p-7">
        <div className="max-w-[16ch]">
          <p className="type-title">Pier Nine at dusk</p>
          <p className="mt-2 text-muted-foreground">Low water at 19:42</p>
        </div>
        <Button className="self-start">Plan a visit</Button>
      </Glass>
    </div>
  ),
} satisfies Meta<typeof Glass>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Upright ribs, as in the door of an old office. What is behind them becomes colour. */
export const Reeded: Story = { args: { kind: "reeded" } };

/** Only light. Good for a frame around the part of a picture that matters. */
export const Clear: Story = { args: { kind: "clear", ink: "bottom" } };
