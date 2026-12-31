import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { Field, OtpField } from "@/components/ui";

const meta = {
  title: "Forms/OtpField",
  component: OtpField,
  args: { length: 6, onValueComplete: fn() },
  render: (args) => (
    <Field label="Code" description="We sent it to ada@example.com.">
      <OtpField {...args} />
    </Field>
  ),
} satisfies Meta<typeof OtpField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole("textbox")[0] as HTMLElement);
    await userEvent.keyboard("294817");
    await expect(args.onValueComplete).toHaveBeenCalled();
  },
};

export const Wrong: Story = {
  args: { defaultValue: "294817" },
  render: (args) => (
    <Field label="Code" error="This code has expired. Ask for a new one.">
      <OtpField {...args} />
    </Field>
  ),
};
