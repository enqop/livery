import type { Meta, StoryObj } from "@storybook/react-vite";
import { House, Library, Search, Settings, UserRound } from "lucide-react";
import * as React from "react";
import { expect } from "storybook/test";
import { Dock } from "@/components/ui";

const items = [
  { label: "Home", href: "/", icon: <House /> },
  { label: "Library", href: "/library", icon: <Library /> },
  { label: "Search", href: "/search", icon: <Search /> },
  { label: "Profile", href: "/profile", icon: <UserRound /> },
  { label: "Settings", href: "/settings", icon: <Settings /> },
];

const meta = {
  title: "Navigation/Dock",
  component: Dock,
  args: { items, currentPath: "/library" },
  argTypes: { items: { control: false } },
} satisfies Meta<typeof Dock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function Places(args) {
    const [path, setPath] = React.useState(args.currentPath);
    return (
      <Dock
        {...args}
        currentPath={path}
        onNavigate={(href, event) => {
          event.preventDefault();
          setPath(href);
        }}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("link", { name: "Search" }));
    await expect(canvas.getByRole("link", { name: "Search" })).toHaveAttribute("aria-current", "page");
  },
};
