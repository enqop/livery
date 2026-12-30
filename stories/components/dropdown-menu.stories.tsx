import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  ChevronDown,
  Copy,
  Ellipsis,
  ExternalLink,
  FolderInput,
  Pencil,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import * as React from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import {
  Button,
  ContextMenu,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLink,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuTrigger,
  IconButton,
} from "@/components/ui";

const meta = {
  title: "Actions/DropdownMenu",
  component: DropdownMenu,
  subcomponents: {
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLink,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuGroup,
    DropdownMenuSeparator,
    DropdownMenuSub,
    ContextMenu,
  },
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

const rename = fn();

export const Playground: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<IconButton label="More actions" icon={<Ellipsis />} variant="outline" />}
      />
      <DropdownMenuContent>
        <DropdownMenuItem icon={<Pencil />} shortcut="mod+e" onClick={rename}>
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />} shortcut="mod+d">
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuSub icon={<FolderInput />} label="Move to">
          <DropdownMenuItem>Archive</DropdownMenuItem>
          <DropdownMenuItem>Client work</DropdownMenuItem>
          <DropdownMenuItem>Experiments</DropdownMenuItem>
        </DropdownMenuSub>
        <DropdownMenuLink icon={<ExternalLink />} href="#site">
          Open the site
        </DropdownMenuLink>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Trash2 />} variant="destructive">
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "More actions" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    const item = await screen.findByRole("menuitem", { name: /Rename/ });
    await waitFor(() => expect(item).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expect(rename).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};

/** Settings that stay open while people try them. */
export const Choices: Story = {
  render: function ViewOptions() {
    const [columns, setColumns] = React.useState({ owner: true, region: false, cost: true });
    const [sort, setSort] = React.useState("name");
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline">
              <SlidersHorizontal /> View <ChevronDown />
            </Button>
          }
        />
        <DropdownMenuContent>
          <DropdownMenuGroup label="Columns">
            {(["owner", "region", "cost"] as const).map((column) => (
              <DropdownMenuCheckboxItem
                key={column}
                checked={columns[column]}
                onCheckedChange={(checked) => setColumns({ ...columns, [column]: checked })}
              >
                {{ owner: "Owner", region: "Region", cost: "Monthly cost" }[column]}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup label="Sort by">
            <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
              <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="updated">Last change</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

/** The same parts, opened with a right click or a long press. */
export const RightClick: Story = {
  render: () => (
    <ContextMenu
      className="flex h-36 w-80 items-center justify-center rounded-surface border border-input border-dashed text-muted-foreground"
      menu={
        <>
          <DropdownMenuItem icon={<Copy />}>Copy path</DropdownMenuItem>
          <DropdownMenuItem icon={<Pencil />}>Rename</DropdownMenuItem>
        </>
      }
    >
      Right click in here
    </ContextMenu>
  ),
};
