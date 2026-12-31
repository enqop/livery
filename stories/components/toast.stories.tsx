import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, waitFor } from "storybook/test";
import { Button, Toaster, toast } from "@/components/ui";

const meta = {
  title: "Feedback/Toast",
  component: Toaster,
  render: (args) => (
    <>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => toast("Link copied")}>
          Copy link
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.success("Project archived", {
              action: { label: "Undo", onClick: () => toast("Project restored") },
            })
          }
        >
          Archive
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.error("Couldn't save", { description: "You're offline. We'll try again." })}
        >
          Save offline
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.promise(new Promise((resolve) => setTimeout(resolve, 1600)), {
              loading: "Uploading 3 files",
              success: "3 files uploaded",
              error: "The upload failed",
            })
          }
        >
          Upload
        </Button>
      </div>
      <Toaster {...args} />
    </>
  ),
} satisfies Meta<typeof Toaster>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Archive" }));
    await userEvent.click(await screen.findByRole("button", { name: "Undo" }));
    await waitFor(() => expect(screen.getByText("Project restored")).toBeVisible());
  },
};
