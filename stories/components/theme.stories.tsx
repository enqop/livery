import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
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
} from "@/components/ui";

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

/** One light section on a dark page. */
export const LightSection: Story = {
  render: () => (
    <Theme mode="light" className="surface max-w-96 bg-background p-8">
      <p className="type-heading">Reading in the sun?</p>
      <p className="mt-2 text-muted-foreground">
        Every theme has a light side, and the contrast is checked in both.
      </p>
      <Button variant="signal" className="mt-6">
        Try it
      </Button>
    </Theme>
  ),
};

/** A page that says nothing is dark. The button steps to light, then to the device's setting. */
export const ColorModes: Story = {
  tags: ["!autodocs"],
  parameters: { keepTheme: true },
  render: () => <ColorModeButton />,
  play: async ({ canvas, userEvent }) => {
    const root = document.documentElement;
    const before = { mode: root.dataset.mode, stored: localStorage.getItem("color-mode") };
    const scheme = () => getComputedStyle(root).colorScheme;
    try {
      delete root.dataset.mode;
      window.dispatchEvent(new Event("enqop:color-mode"));
      await expect(await canvas.findByRole("button", { name: "Colour mode: light" })).toBeVisible();
      await expect(scheme()).toBe("light");
      await userEvent.click(canvas.getByRole("button"));
      await canvas.findByRole("button", { name: "Colour mode: dark" });
      await expect(scheme()).toBe("dark");
      await userEvent.click(canvas.getByRole("button"));
      await canvas.findByRole("button", { name: "Colour mode: same as device" });
      await expect(scheme()).toBe("light dark");
      await expect(localStorage.getItem("color-mode")).toBe("system");
      // Two presses at once: the second skips the transition of the first, without an error.
      canvas.getByRole("button").click();
      canvas.getByRole("button").click();
      await canvas.findByRole("button", { name: "Colour mode: light" });
    } finally {
      if (before.mode) root.dataset.mode = before.mode;
      else delete root.dataset.mode;
      if (before.stored) localStorage.setItem("color-mode", before.stored);
      else localStorage.removeItem("color-mode");
      window.dispatchEvent(new Event("enqop:color-mode"));
    }
  },
};
