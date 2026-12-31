import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Checkbox, CheckboxGroup } from "@/components/ui";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  subcomponents: { CheckboxGroup },
  args: {
    label: "Email me a weekly summary",
    description: "Sent on Mondays. No other mail.",
    onCheckedChange: fn(),
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Email me a weekly summary" });
    await userEvent.click(canvas.getByText("Email me a weekly summary"));
    await expect(box).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledOnce();
  },
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox label="Off" />
      <Checkbox label="On" defaultChecked />
      <Checkbox label="Some of them" indeterminate />
      <Checkbox label="Not available on this plan" disabled />
      <Checkbox label="I have read the terms" error="Agree to the terms to go on." />
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <CheckboxGroup
      label="Tell me about"
      description="Choose as many as you like."
      defaultValue={["incidents"]}
      items={[
        {
          value: "incidents",
          label: "Incidents",
          description: "When something breaks and when it is fixed.",
        },
        { value: "deploys", label: "Deploys" },
        { value: "invoices", label: "Invoices" },
      ]}
    />
  ),
};
