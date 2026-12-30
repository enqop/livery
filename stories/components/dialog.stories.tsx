import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import * as React from "react";
import { expect, fn, screen, waitFor } from "storybook/test";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
  Field,
  Form,
  Input,
  Select,
} from "@/components/ui";

const meta = {
  title: "Overlays/Dialog",
  component: Dialog,
  subcomponents: { DialogContent, DialogFooter, DialogTrigger, DialogClose },
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

const create = fn();

/** Saving closes it. Closing it returns focus to the button that opened it. */
export const Playground: Story = {
  render: function NewProject() {
    const [open, setOpen] = React.useState(false);
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button>
              <Plus /> New project
            </Button>
          }
        />
        <DialogContent title="New project" description="You can rename it later.">
          <Form
            onFormSubmit={(values) => {
              create(values);
              setOpen(false);
            }}
          >
            <Field label="Name" name="name" description="Lowercase letters and hyphens.">
              <Input required pattern="[a-z\-]+" placeholder="atlas-web" />
            </Field>
            <Field label="Region" name="region">
              <Select
                defaultValue="fra"
                items={[
                  { value: "fra", label: "Frankfurt" },
                  { value: "iad", label: "Virginia" },
                ]}
              />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button type="submit">Create project</Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "New project" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "New project" });
    await expect(dialog).toHaveAccessibleDescription("You can rename it later.");
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "atlas-web");
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(create).toHaveBeenCalledWith(expect.objectContaining({ name: "atlas-web", region: "fra" }));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
