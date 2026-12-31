import type { Meta, StoryObj } from "@storybook/react-vite";
import { Inbox, SearchX } from "lucide-react";
import { Button, Empty } from "@/components/ui";

const meta = {
  title: "Feedback/Empty",
  component: Empty,
  args: {
    icon: <Inbox />,
    title: "No messages yet",
    description: "Share your address and the first one will show up here.",
    action: <Button>Copy my address</Button>,
    className: "w-[min(30rem,88vw)]",
  },
  argTypes: { icon: { control: false }, action: { control: false } },
} satisfies Meta<typeof Empty>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const NoResults: Story = {
  args: {
    icon: <SearchX />,
    title: "Nothing for “kubernets”",
    description: "Check the spelling, or try a shorter word.",
    action: <Button variant="outline">Clear search</Button>,
  },
};
