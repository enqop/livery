import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Badge, RadioGroup } from "@/components/ui";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  args: {
    label: "Who can see this?",
    defaultValue: "team",
    items: [
      { value: "me", label: "Only me" },
      { value: "team", label: "My team" },
      { value: "link", label: "Anyone with the link" },
    ],
    onValueChange: fn(),
  },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole("radio", { name: "My team" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("radio", { name: "Anyone with the link" })).toBeChecked();
    await expect(args.onValueChange).toHaveBeenCalledWith("link");
  },
};

/** For choices people compare before they decide. */
export const Cards: Story = {
  args: {
    label: "Plan",
    variant: "card",
    defaultValue: "pro",
    items: [
      { value: "free", label: "Free", description: "One project, seven days of logs.", trailing: "$0" },
      { value: "pro", label: "Pro", description: "Ten projects, thirty days of logs.", trailing: "$12" },
      {
        value: "team",
        label: "Team",
        description: "Shared projects and an audit log.",
        trailing: <Badge>Soon</Badge>,
        disabled: true,
      },
    ],
    className: "w-[min(26rem,86vw)]",
  },
};
