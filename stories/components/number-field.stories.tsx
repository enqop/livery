import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Field, NumberField } from "@/components/ui";

const meta = {
  title: "Forms/NumberField",
  component: NumberField,
  args: { defaultValue: 3, min: 1, max: 20, onValueChange: fn() },
  render: (args) => (
    <Field label="Seats" description="Up to 20. You can change this later.">
      <NumberField {...args} />
    </Field>
  ),
} satisfies Meta<typeof NumberField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Increase" }));
    await expect(args.onValueChange).toHaveBeenCalledWith(4);
    await expect(canvas.getByRole("textbox", { name: "Seats" })).toHaveValue("4");
  },
};

export const Currency: Story = {
  args: {
    defaultValue: 250,
    min: 0,
    max: 5000,
    step: 50,
    format: { style: "currency", currency: "USD", maximumFractionDigits: 0 },
  },
  render: (args) => (
    <Field label="Monthly limit" description="We pause the service when it is reached.">
      <NumberField {...args} className="w-52" />
    </Field>
  ),
};
