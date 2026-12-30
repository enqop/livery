import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ColorModeButton,
  Field,
  Select,
  Theme,
} from "@enqop/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Brand/Theme",
  component: Theme,
  subcomponents: { ColorModeButton },
} satisfies Meta<typeof Theme>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Four themes on one page. The markup inside each is the same. */
export const Playground: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      {["enqop", "dusk", "enamel", "relay"].map((name) => (
        <Theme key={name} name={name} className="rounded-surface p-6">
          <Card>
            <CardHeader>
              <CardTitle>Nightly backup</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <Badge tone="signal">Running</Badge>
                <span className="type-small text-muted-foreground">since 02:00</span>
              </div>
              <Field label="Keep for">
                <Select
                  defaultValue="30"
                  items={[
                    { value: "7", label: "7 days" },
                    { value: "30", label: "30 days" },
                  ]}
                />
              </Field>
              <Button>Save</Button>
            </CardContent>
          </Card>
        </Theme>
      ))}
    </div>
  ),
};

/** One dark section on a light page. */
export const DarkSection: Story = {
  render: () => (
    <Theme mode="dark" className="surface max-w-96 bg-background p-8">
      <p className="type-heading">Work at night?</p>
      <p className="mt-2 text-muted-foreground">
        Every theme has a dark side, and the contrast is checked in both.
      </p>
      <Button variant="signal" className="mt-6">
        Try it
      </Button>
    </Theme>
  ),
};
