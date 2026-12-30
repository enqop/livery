import type { Meta, StoryObj } from "@storybook/react-vite";
import { Activity, CreditCard, House, Plus, Rocket, Search, Settings, Users } from "lucide-react";
import { expect } from "storybook/test";
import { AppShell, Avatar, Button, ColorModeButton, Empty, Kbd, PageHeader } from "@/components/ui";

const meta = {
  title: "Navigation/AppShell",
  component: AppShell,
  subcomponents: { PageHeader },
  parameters: { layout: "fullscreen" },
  args: {
    brand: "Atlas",
    currentPath: "/deploys",
    nav: [
      {
        items: [
          { label: "Overview", href: "/", icon: <House /> },
          { label: "Deploys", href: "/deploys", icon: <Rocket />, badge: 3 },
          { label: "Traffic", href: "/traffic", icon: <Activity /> },
        ],
      },
      {
        label: "Workspace",
        items: [
          { label: "People", href: "/people", icon: <Users /> },
          { label: "Billing", href: "/billing", icon: <CreditCard /> },
          { label: "Settings", href: "/settings", icon: <Settings /> },
        ],
      },
    ],
    sidebarTop: (
      <Button variant="outline" size="sm" className="w-full justify-start font-normal text-muted-foreground">
        <Search /> Search <Kbd keys="mod+k" className="ms-auto" />
      </Button>
    ),
    sidebarFooter: (
      <div className="flex items-center gap-2.5 px-2">
        <Avatar name="Inés Duarte" size="sm" decorative />
        <span className="type-small flex-1 truncate">Inés Duarte</span>
        <ColorModeButton size="sm" />
      </div>
    ),
    children: (
      <>
        <PageHeader
          title="Deploys"
          description="Every version of the site, newest first."
          actions={
            <Button>
              <Plus /> New deploy
            </Button>
          }
        />
        <Empty
          icon={<Rocket />}
          title="No deploys yet"
          description="Push to the main branch and the first one appears here."
          action={<Button variant="outline">Connect a repository</Button>}
          className="rounded-surface border border-input border-dashed"
        />
      </>
    ),
  },
  argTypes: {
    brand: { control: false },
    nav: { control: false },
    sidebarTop: { control: false },
    sidebarFooter: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof AppShell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveTextContent("Deploys");
  },
};

/** The navigation moves behind a menu button. */
export const Phone: Story = { globals: { viewport: { value: "mobile1" } } };

/** `foldable` adds a button that folds the sidebar to a rail of icons. */
export const Foldable: Story = {
  args: { foldable: true, defaultFolded: true },
  play: async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole("navigation", { name: "Main" });
    await expect(nav.querySelectorAll("a")).toHaveLength(6);
    await userEvent.click(canvas.getByRole("button", { name: "Unfold the sidebar" }));
    await expect(canvas.getByText("Workspace")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Fold the sidebar" }));
  },
};
