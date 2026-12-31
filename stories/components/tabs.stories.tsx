import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileCode2, ScrollText, SlidersHorizontal } from "lucide-react";
import { expect } from "storybook/test";
import { CodeBlock, DescriptionList, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { defaultValue: "logs", orientation: "horizontal" },
  render: (args) => (
    <Tabs {...args} className="w-[min(36rem,88vw)]">
      <TabsList label="Deploy 8f2c1a">
        <TabsTrigger value="logs">
          <ScrollText /> Logs
        </TabsTrigger>
        <TabsTrigger value="config">
          <SlidersHorizontal /> Settings
        </TabsTrigger>
        <TabsTrigger value="source">
          <FileCode2 /> Source
        </TabsTrigger>
      </TabsList>
      <TabsContent value="logs">
        <CodeBlock code={"Installed 214 packages in 3.1 s\nBuilt 38 pages in 9.4 s\nLive at atlas.example"} />
      </TabsContent>
      <TabsContent value="config">
        <DescriptionList
          items={[
            { term: "Machine", description: "Small" },
            { term: "Region", description: "Frankfurt" },
          ]}
        />
      </TabsContent>
      <TabsContent value="source">
        <p className="text-muted-foreground">Built from commit 8f2c1a on main.</p>
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("tab", { name: "Settings" }));
    await expect(await canvas.findByRole("tabpanel", { name: "Settings" })).toHaveTextContent("Frankfurt");
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Source" })).toHaveFocus();
  },
};

export const Vertical: Story = {
  ...Playground,
  args: { defaultValue: "config", orientation: "vertical" },
  play: undefined,
};
