import type { Meta, StoryObj } from "@storybook/react-vite";
import { Ellipsis } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  IconButton,
  Meter,
} from "@/components/ui";

const meta = {
  title: "Display/Card",
  component: Card,
  subcomponents: { CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Card className="w-[min(24rem,88vw)]">
      <CardHeader>
        <CardTitle as="h2">Storage</CardTitle>
        <CardDescription>Images, backups and logs</CardDescription>
        <CardAction>
          <IconButton size="sm" label="Storage options" icon={<Ellipsis />} />
        </CardAction>
      </CardHeader>
      <CardContent>
        <Meter label="Used" value={68} max={100} limit={90} format={(value) => `${value} of 100 GB`} />
      </CardContent>
      <CardFooter>
        <span className="type-small text-muted-foreground">Full in about 40 days</span>
        <Button size="sm" variant="outline" className="ms-auto">
          Add space
        </Button>
      </CardFooter>
    </Card>
  ),
};

/** Content on its own needs no header. */
export const Plain: Story = {
  render: () => (
    <Card className="w-[min(24rem,88vw)]">
      <CardContent>
        <Badge>Changelog</Badge>
        <p className="type-subheading mt-3">Search looks inside code now</p>
        <p className="type-small mt-1 text-muted-foreground">
          Results from the lesson you are reading come first.
        </p>
      </CardContent>
    </Card>
  ),
};
