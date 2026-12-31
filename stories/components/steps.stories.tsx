import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect } from "storybook/test";
import { Button, Steps } from "@/components/ui";

const meta = {
  title: "Navigation/Steps",
  component: Steps,
  args: {
    current: 1,
    items: [
      { label: "Account", href: "#account" },
      { label: "Repository", href: "#repo" },
      { label: "First deploy" },
    ],
  },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Steps>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Account.*done/ })).toBeVisible();
    await expect(canvas.getByText("Repository").closest("li")).toHaveAttribute("aria-current", "step");
  },
};

/** A row for the top of a lesson. Finished parts can be visited again. */
export const Bar: Story = {
  render: function Lesson() {
    const [current, setCurrent] = React.useState(3);
    const items = Array.from({ length: 9 }, (_, index) => ({
      label: `Part ${index + 1}`,
      href: `#part-${index + 1}`,
    }));
    return (
      <div className="flex w-[min(34rem,88vw)] flex-col gap-6">
        <Steps variant="bar" label="Lesson" current={current} items={items} />
        <div className="flex justify-between">
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
            Back
          </Button>
          <Button disabled={current === items.length - 1} onClick={() => setCurrent(current + 1)}>
            Continue
          </Button>
        </div>
      </div>
    );
  },
};
