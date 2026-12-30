import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";
import { Field, Select } from "@/components/ui";

const meta = {
  title: "Forms/Select",
  component: Select,
  args: {
    items: [
      { value: "fra", label: "Frankfurt" },
      { value: "dub", label: "Dublin" },
      { value: "iad", label: "Virginia" },
      { value: "gru", label: "São Paulo" },
      { value: "nrt", label: "Tokyo", disabled: true },
    ],
    onValueChange: fn(),
  },
  argTypes: { items: { control: false } },
  render: (args) => (
    <Field label="Region" className="w-72">
      <Select {...args} />
    </Field>
  ),
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Region" });
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole("option", { name: "Dublin" }));
    await expect(args.onValueChange).toHaveBeenCalledWith("dub");
    await expect(trigger).toHaveTextContent("Dublin");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  },
};

export const Groups: Story = {
  args: {
    defaultValue: "small",
    items: [
      {
        label: "Shared",
        items: [
          { value: "nano", label: "Nano", description: "256 MB, for previews" },
          { value: "small", label: "Small", description: "1 GB, for most sites" },
        ],
      },
      { label: "Dedicated", items: [{ value: "large", label: "Large", description: "8 GB and 4 cores" }] },
    ],
  },
  render: (args) => (
    <Field label="Machine" className="w-72">
      <Select {...args} />
    </Field>
  ),
};

/** Without a `Field`, in a toolbar, it needs an `aria-label`. */
export const Small: Story = {
  args: { size: "sm", defaultValue: "fra", "aria-label": "Region" },
  render: (args) => <Select {...args} />,
};
