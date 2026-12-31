import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { ButtonLink, ColorModeButton, EnqopWordmark, SiteHeader } from "@/components/ui";

const meta = {
  title: "Navigation/SiteHeader",
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
  args: {
    brand: <EnqopWordmark />,
    currentPath: "/writing",
    nav: [
      { label: "Work", href: "/work" },
      { label: "Writing", href: "/writing" },
      { label: "About", href: "/about" },
    ],
    actions: (
      <>
        <ColorModeButton />
        <ButtonLink href="#contact" size="sm">
          Get in touch
        </ButtonLink>
      </>
    ),
  },
  argTypes: { brand: { control: false }, nav: { control: false }, actions: { control: false } },
} satisfies Meta<typeof SiteHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Writing" })).toHaveAttribute("aria-current", "page");
  },
};

/** On a phone the links move into a sheet. */
export const Phone: Story = { globals: { viewport: { value: "mobile1" } } };
