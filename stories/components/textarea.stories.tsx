import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field, Textarea } from "@/components/ui";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  args: { rows: 3 },
  render: (args) => (
    <Field
      label="What changed?"
      description="Two or three sentences for people who missed it."
      className="w-100 max-w-full"
    >
      <Textarea {...args} />
    </Field>
  ),
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** It grows with the text, up to a limit. */
export const Filled: Story = {
  args: {
    defaultValue:
      "Search now looks inside code blocks too.\n\nResults from the lesson you are reading come first. Everything else is sorted by how recently it changed.",
  },
};
