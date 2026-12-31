import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { CodeBlock } from "@/components/ui";

const code = `export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const cached = await env.PAGES.get(pathname);
    if (cached) return new Response(cached);
    return new Response("Not found", { status: 404 });
  },
};`;

const meta = {
  title: "Display/CodeBlock",
  component: CodeBlock,
  args: { code, title: "worker.js", className: "w-[min(38rem,90vw)]" },
} satisfies Meta<typeof CodeBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Lines that explain themselves when they are pressed. */
export const WithNotes: Story = {
  args: {
    notes: {
      2: "Runs once for every request. Nothing stays in memory between two of them.",
      4: "Looks the page up in a store that is copied to every data center, so the answer is close by.",
      6: "Only reached when the store has no page with this address.",
    },
  },
  play: async ({ canvas, userEvent }) => {
    const line = canvas.getByRole("button", { name: /env.PAGES.get/ });
    await userEvent.click(line);
    await expect(line).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(/copied to every data center/)).toBeVisible();
  },
};

export const Highlighted: Story = { args: { highlight: [4, 5] } };

export const OneLine: Story = {
  args: { title: undefined, code: "npx shadcn@latest add enqop/livery/button" },
};
