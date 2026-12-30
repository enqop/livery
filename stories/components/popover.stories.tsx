import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleHelp, Share2 } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";
import {
  Button,
  Field,
  IconButton,
  Input,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui";

const meta = {
  title: "Overlays/Popover",
  component: Popover,
  subcomponents: { PopoverContent, PopoverTrigger, PopoverClose },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="outline">
            <Share2 /> Share
          </Button>
        }
      />
      <PopoverContent title="Share this page" description="Anyone with the link can read it.">
        <div className="flex flex-col gap-3">
          <Field label="Link" hideLabel>
            <Input readOnly defaultValue="https://atlas.example/s/9d1" />
          </Field>
          <PopoverClose render={<Button className="w-full">Copy link</Button>} />
        </div>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Share" });
    await userEvent.click(trigger);
    await screen.findByRole("dialog", { name: "Share this page" });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};

export const Explanation: Story = {
  render: () => (
    <span className="inline-flex items-center gap-1">
      Error budget
      <Popover>
        <PopoverTrigger
          render={
            <IconButton size="sm" tooltip={false} label="About the error budget" icon={<CircleHelp />} />
          }
        />
        <PopoverContent title="Error budget" side="right">
          <p className="type-small text-muted-foreground">
            How long the service may be down this month without breaking its promise of 99.9%. That is 43
            minutes.
          </p>
        </PopoverContent>
      </Popover>
    </span>
  ),
};
