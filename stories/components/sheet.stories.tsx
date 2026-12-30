import type { Meta, StoryObj } from "@storybook/react-vite";
import { SlidersHorizontal } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";
import {
  Badge,
  Button,
  CheckboxGroup,
  DescriptionList,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
  Slider,
} from "@/components/ui";

const meta = {
  title: "Overlays/Sheet",
  component: Sheet,
  subcomponents: { SheetContent, SheetTrigger, SheetClose },
} satisfies Meta<typeof Sheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { side: "right" },
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger
        render={
          <Button variant="outline">
            <SlidersHorizontal /> Filters
          </Button>
        }
      />
      <SheetContent
        title="Filters"
        footer={
          <>
            <Button variant="ghost">Reset</Button>
            <SheetClose render={<Button>Show 18 lessons</Button>} />
          </>
        }
      >
        <div className="flex flex-col gap-8">
          <CheckboxGroup
            label="Level"
            defaultValue={["first"]}
            items={[
              { value: "first", label: "First steps" },
              { value: "practice", label: "Practice" },
              { value: "deep", label: "Deep dives" },
            ]}
          />
          <Slider
            label="Up to"
            defaultValue={15}
            min={5}
            max={60}
            step={5}
            format={(value) => `${value} minutes`}
          />
        </div>
      </SheetContent>
    </Sheet>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    await screen.findByRole("dialog", { name: "Filters" });
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  },
};

/** The details of one record, beside the list it came from. */
export const Details: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline">Open deploy 8f2c1a</Button>} />
      <SheetContent title="8f2c1a" description="Fix the empty state of search">
        <DescriptionList
          items={[
            { term: "Status", description: <Badge tone="success">Live</Badge> },
            { term: "Branch", description: "main" },
            { term: "Built in", description: "41 s" },
            { term: "By", description: "Inés Duarte" },
          ]}
        />
      </SheetContent>
    </Sheet>
  ),
};
