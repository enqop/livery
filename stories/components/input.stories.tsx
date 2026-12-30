import type { Meta, StoryObj } from "@storybook/react-vite";
import { Copy, Search } from "lucide-react";
import { expect } from "storybook/test";
import { Field, IconButton, Input, PasswordInput } from "@/components/ui";

const meta = {
  title: "Forms/Input",
  component: Input,
  subcomponents: { PasswordInput },
  args: { placeholder: "Ada Lovelace" },
  argTypes: { leading: { control: false }, trailing: { control: false } },
  render: (args) => (
    <Field label="Full name" className="w-80">
      <Input {...args} />
    </Field>
  ),
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Units and icons stay out of the value. */
export const LeadingAndTrailing: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-6">
      <Field label="Search lessons" hideLabel>
        <Input type="search" placeholder="Search lessons" leading={<Search />} />
      </Field>
      <Field label="Timeout">
        <Input
          inputMode="numeric"
          defaultValue="30"
          trailing={<span className="type-small pe-2">sec</span>}
        />
      </Field>
      <Field label="Webhook address">
        <Input
          readOnly
          defaultValue="https://atlas.example/hooks/8f2"
          trailing={<IconButton size="sm" label="Copy address" icon={<Copy />} />}
        />
      </Field>
    </div>
  ),
};

export const Password: Story = {
  render: () => (
    <Field label="Password" className="w-80">
      <PasswordInput defaultValue="correct horse" autoComplete="current-password" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Password");
    await expect(input).toHaveAttribute("type", "password");
    await userEvent.click(canvas.getByRole("button", { name: "Show password" }));
    await expect(input).toHaveAttribute("type", "text");
  },
};
