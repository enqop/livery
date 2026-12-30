import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardContent, Skeleton } from "@/components/ui";

const meta = { title: "Feedback/Skeleton", component: Skeleton } satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <Card className="w-80" aria-busy="true" aria-label="Loading the profile" role="region">
      <CardContent className="flex items-center gap-4">
        <Skeleton className="size-12 shrink-0 rounded-full" />
        <div className="flex flex-1 flex-col gap-2.5">
          <Skeleton className="w-3/5" />
          <Skeleton className="h-3 w-4/5" />
        </div>
      </CardContent>
    </Card>
  ),
};
