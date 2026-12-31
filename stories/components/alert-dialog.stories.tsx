import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen, waitFor } from "storybook/test";
import { AlertDialog, AlertDialogContent, AlertDialogTrigger, Button } from "@/components/ui";

const meta = {
  title: "Overlays/AlertDialog",
  component: AlertDialog,
  subcomponents: { AlertDialogContent, AlertDialogTrigger },
} satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

const remove = fn();

/** Focus starts on the safe answer. */
export const Playground: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive">Delete project</Button>} />
      <AlertDialogContent
        title="Delete “atlas”?"
        description="Its 14 deploys and all of its logs are deleted too. This can't be undone."
        action="Delete project"
        onAction={remove}
      />
    </AlertDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delete project" });
    await userEvent.click(trigger);
    await screen.findByRole("alertdialog", { name: "Delete “atlas”?" });
    await waitFor(() => expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    await expect(remove).not.toHaveBeenCalled();
  },
};

/** For a step that is final but removes nothing. */
export const Send: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button>Send to 1,204 people</Button>} />
      <AlertDialogContent
        tone="default"
        title="Send “What's new in March”?"
        description="1,204 subscribers get it in the next ten minutes. A sent email can't be taken back."
        action="Send now"
        cancel="Keep editing"
      />
    </AlertDialog>
  ),
};
