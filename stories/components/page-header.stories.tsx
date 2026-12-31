import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, Button, PageHeader } from "@/components/ui";

const meta = {
  title: "Navigation/PageHeader",
  component: PageHeader,
  parameters: { layout: "padded" },
  args: {
    title: "checkout",
    description: "Takes the payment and writes the order.",
    breadcrumb: [{ label: "Services", href: "#services" }, { label: "checkout" }],
    status: (
      <Badge tone="success" dot>
        Healthy
      </Badge>
    ),
    actions: (
      <>
        <Button variant="outline">Edit</Button>
        <Button>Deploy</Button>
      </>
    ),
  },
  argTypes: { status: { control: false }, actions: { control: false }, breadcrumb: { control: false } },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
