import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";
import { Button, Carousel } from "@/components/ui";
import { Cover } from "../examples/parts/covers";

const covers = [
  { id: "dunes", title: "Shaped by wind", description: "Nine days, one ridge, no footprints." },
  { id: "tide", title: "Low water", description: "What the harbour keeps when the sea goes out." },
  { id: "orchard", title: "Orchard rows", description: "Counted from above, picked by hand." },
  { id: "dusk", title: "Slow evenings", description: "The sun takes an hour here. So did we." },
  { id: "snow", title: "First snow", description: "Everything loud is under it." },
  { id: "signal", title: "Warning light", description: "A lamp that has worked since 1911." },
  { id: "night", title: "Open late", description: "Three streets that never close." },
] as const;

const meta = {
  title: "Display/Carousel",
  component: Carousel,
  args: {
    label: "Photo stories",
    defaultValue: "orchard",
    items: covers.map((cover) => ({
      ...cover,
      media: <Cover name={cover.id} />,
      action: (
        <Button variant="secondary" size="sm">
          Open the story
        </Button>
      ),
    })),
  },
  argTypes: { items: { control: false }, value: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-[min(100vw-2rem,52rem)]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await waitFor(() => expect(canvas.getByText("Slow evenings")).toBeVisible());
    await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
    await waitFor(() => expect(canvas.getByText("Low water")).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Open late" }));
    await expect(canvas.getByRole("button", { name: "Open late" })).toHaveAttribute("aria-current", "true");
  },
};

/** The cards lie on a hill, and the words are in the valley. */
export const Arc: Story = { args: { layout: "arc" } };

/** The cards stand in a circle and turn. */
export const Ring: Story = { args: { layout: "ring" } };
