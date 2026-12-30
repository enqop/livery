import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, BookOpen, FilePlus2, House, LogOut, Moon, Rocket, Search, Settings } from "lucide-react";
import * as React from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import { Button, CommandPalette, Kbd } from "@/components/ui";

const deploy = fn();

const meta = {
  title: "Actions/CommandPalette",
  component: CommandPalette,
  args: {
    groups: [
      {
        label: "Pages",
        items: [
          { label: "Overview", icon: <House />, hint: "Atlas", onSelect: fn() },
          {
            label: "Deploys",
            icon: <Rocket />,
            hint: "Atlas",
            keywords: ["releases", "versions"],
            onSelect: fn(),
          },
          {
            label: "Traffic",
            icon: <Activity />,
            hint: "Atlas",
            keywords: ["requests", "analytics"],
            onSelect: fn(),
          },
          { label: "Settings", icon: <Settings />, hint: "Atlas", shortcut: "mod+,", onSelect: fn() },
        ],
      },
      {
        label: "Actions",
        items: [
          { label: "Deploy the main branch", icon: <Rocket />, shortcut: "mod+enter", onSelect: deploy },
          { label: "Write a new post", icon: <FilePlus2 />, onSelect: fn() },
          { label: "Switch to dark mode", icon: <Moon />, keywords: ["theme", "night"], onSelect: fn() },
          { label: "Read the documentation", icon: <BookOpen />, keywords: ["help"], onSelect: fn() },
          { label: "Sign out", icon: <LogOut />, keywords: ["log out"], onSelect: fn() },
        ],
      },
    ],
  },
  argTypes: { groups: { control: false }, open: { control: false } },
} satisfies Meta<typeof CommandPalette>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Palette(args) {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          <Search /> Search <Kbd keys="mod+k" className="-me-1" />
        </Button>
        <CommandPalette {...args} open={open} onOpenChange={setOpen} />
      </>
    );
  },
  play: async ({ canvas, userEvent, step }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Search/ }));
    await waitFor(() => expect(screen.getByRole("combobox")).toHaveFocus());
    await step("finds a page by a word that isn't in its name", async () => {
      await userEvent.keyboard("releases");
      await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
      await expect(screen.getByRole("option")).toHaveTextContent("Deploys");
    });
    await step("runs the highlighted command with Enter", async () => {
      await userEvent.clear(screen.getByRole("combobox"));
      await userEvent.keyboard("deploy the");
      await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
      await userEvent.keyboard("{Enter}");
      await expect(deploy).toHaveBeenCalled();
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    });
  },
};
