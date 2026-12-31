import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";
import { Combobox, Field, MultiCombobox } from "@/components/ui";

const languages = [
  ["ts", "TypeScript"],
  ["js", "JavaScript"],
  ["py", "Python"],
  ["go", "Go"],
  ["rs", "Rust"],
  ["swift", "Swift"],
  ["kt", "Kotlin"],
  ["java", "Java"],
  ["rb", "Ruby"],
  ["php", "PHP"],
  ["ex", "Elixir"],
  ["zig", "Zig"],
  ["c", "C"],
  ["cpp", "C++"],
  ["cs", "C#"],
  ["hs", "Haskell"],
  ["sql", "SQL"],
].map(([value = "", label = ""]) => ({ value, label }));

const meta = {
  title: "Forms/Combobox",
  component: Combobox,
  subcomponents: { MultiCombobox },
  args: { items: languages, placeholder: "Search languages", onValueChange: fn() },
  argTypes: { items: { control: false } },
  render: (args) => (
    <Field label="Language" className="w-72">
      <Combobox {...args} />
    </Field>
  ),
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Language" });
    await userEvent.type(input, "ru");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(2));
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await expect(args.onValueChange).toHaveBeenCalledWith("rs");
    await expect(input).toHaveValue("Rust");
  },
};

/** Backspace in an empty box removes the last one. */
export const Several: Story = {
  render: () => (
    <Field label="Reviewers" description="Everyone here has to approve." className="w-96 max-w-full">
      <MultiCombobox
        defaultValue={["ines", "tomas"]}
        placeholder="Search people"
        items={[
          { value: "ines", label: "Inés Duarte", description: "Platform" },
          { value: "tomas", label: "Tomás Rey", description: "Design" },
          { value: "yuki", label: "Yuki Mori", description: "Platform" },
          { value: "sam", label: "Sam Okafor", description: "Security" },
          { value: "lena", label: "Lena Vogt", description: "Data" },
        ]}
      />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove Tomás Rey" }));
    await waitFor(() => expect(canvas.queryByText("Tomás Rey")).toBeNull());
    await expect(canvas.getByText("Inés Duarte")).toBeVisible();
  },
};
