import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Download, Play, Plus, Trash2 } from "lucide-react";
import * as React from "react";
import { expect, fn } from "storybook/test";
import { Button, ButtonLink } from "@/components/ui";

const meta = {
  title: "Actions/Button",
  component: Button,
  subcomponents: { ButtonLink },
  args: { children: "Save changes", onClick: fn() },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

/** One `default` button per view. The others step back so it can lead. */
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Publish</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="outline">Save draft</Button>
      <Button variant="ghost">Discard</Button>
      <Button variant="link">See the history</Button>
      <Button variant="signal">
        <Play /> Run now
      </Button>
      <Button variant="destructive">
        <Trash2 /> Delete post
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Add row</Button>
      <Button>Add project</Button>
      <Button size="lg">Create account</Button>
    </div>
  ),
};

/** An icon goes before the text when it names the action, and after it when it points somewhere. */
export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <Plus /> New project
      </Button>
      <Button variant="outline">
        <Download /> Export CSV
      </Button>
      <Button variant="ghost">
        Read the guide <ArrowRight />
      </Button>
    </div>
  ),
};

/** The width stays the same, so nothing around it moves. A second press does nothing. */
export const Loading: Story = {
  args: { children: "Deploy" },
  render: function Deploy(args) {
    const [loading, setLoading] = React.useState(false);
    return (
      <Button
        {...args}
        loading={loading}
        onClick={(event) => {
          args.onClick?.(event);
          setLoading(true);
          setTimeout(() => setLoading(false), 1500);
        }}
      />
    );
  },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button");
    const { width } = button.getBoundingClientRect();
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button.getBoundingClientRect().width).toBe(width);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    await expect(button).toHaveFocus();
  },
};

/** Say nearby why a button can't be pressed yet. */
export const Disabled: Story = {
  args: { disabled: true, children: "Merge" },
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} />
      <p className="type-small text-muted-foreground">Two checks are still running.</p>
    </div>
  ),
};

/** Looks like a button, but it is a link: it can be opened in a new tab and copied. */
export const AsLink: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <ButtonLink href="#start" size="lg">
        Start the first lesson <ArrowRight />
      </ButtonLink>
      <ButtonLink href="#plans" size="lg" variant="outline">
        Compare plans
      </ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Compare plans" })).toHaveAttribute("href", "#plans");
  },
};
