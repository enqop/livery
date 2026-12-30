import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { expect, fn } from "storybook/test";
import { Pagination } from "@/components/ui";

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  args: {
    page: 1,
    pageSize: 25,
    total: 1204,
    noun: "deploys",
    onPageChange: fn(),
    className: "w-[min(32rem,88vw)]",
  },
  render: function Pages(args) {
    const [page, setPage] = React.useState(args.page);
    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Next page" }));
    await expect(canvas.getByText(/26 to 50 of 1,204/)).toBeVisible();
  },
};
