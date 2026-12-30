import { ArrowRight, Play } from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  Input,
  LineChart,
  Meter,
  RadioGroup,
  Select,
  Slider,
  Stat,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  ToggleGroup,
} from "@/components/ui";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A bit of everything, to judge a theme by. */
export function Specimen() {
  return (
    <div className="@container flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h2 className="type-title max-w-[16ch]">Good morning. Two things need you</h2>
          <p className="mt-2 max-w-[44ch] text-muted-foreground">
            Everything else runs by itself. Here is what changed while you were away.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline">Later</Button>
          <Button>
            Look at them <ArrowRight />
          </Button>
        </div>
      </header>

      <Tabs defaultValue="today">
        <TabsList label="Period">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">This week</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle as="h3">Readers</CardTitle>
            <CardAction>
              <ToggleGroup
                label="View"
                size="sm"
                defaultValue="days"
                items={[
                  { value: "days", label: "Days" },
                  { value: "hours", label: "Hours" },
                ]}
              />
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-6">
              <Stat label="This week" value="18,240" change="+9%" trend="good" note="than last week" />
              <Stat label="Left early" value="31" unit="%" change="+4%" trend="bad" note="than last week" />
            </div>
            <LineChart
              hideLabel
              label="Readers by source"
              x={days}
              height="10rem"
              series={[
                { name: "Search", values: [1200, 1320, 1280, 1510, 1620, 1180, 1090] },
                { name: "Links", values: [640, 700, 760, 720, 910, 830, 780] },
                { name: "Direct", values: [410, 380, 420, 450, 440, 300, 290] },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h3">Next run</CardTitle>
            <CardAction>
              <Badge tone="signal">Live</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Field label="Name">
              <Input defaultValue="Nightly import" />
            </Field>
            <Field label="Region">
              <Select
                defaultValue="fra"
                items={[
                  { value: "fra", label: "Frankfurt" },
                  { value: "iad", label: "Virginia" },
                ]}
              />
            </Field>
            <Slider label="Speed" defaultValue={60} format={(value) => `${value}%`} />
            <Switch label="Tell me when it is done" defaultChecked />
            <Checkbox label="Keep the old files" defaultChecked />
          </CardContent>
          <CardFooter>
            <Button variant="signal" className="w-full">
              <Play /> Run now
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-2">
        <Card>
          <CardContent className="flex flex-col gap-5">
            <Meter label="Storage" value={68} limit={90} format={(value) => `${value} of 100 GB`} />
            <Meter label="Seats" value={96} limit={90} format={(value) => `${value} of 100`} />
            <div className="flex flex-wrap gap-2">
              <Badge>Draft</Badge>
              <Badge tone="success">Paid</Badge>
              <Badge tone="warning">Expires soon</Badge>
              <Badge tone="info">In review</Badge>
              <Badge tone="destructive">Failed</Badge>
            </div>
            <div className="flex items-center gap-3">
              <Avatar name="Inés Duarte" decorative />
              <div className="min-w-0 flex-1">
                <p className="type-label">Inés Duarte</p>
                <p className="type-caption text-muted-foreground">Changed the plan an hour ago</p>
              </div>
              <Button size="sm" variant="secondary">
                Undo
              </Button>
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-5">
          <Alert tone="warning" title="Your card expires this month">
            Add a new one before the 30th.
          </Alert>
          <RadioGroup
            hideLabel
            label="Plan"
            variant="card"
            defaultValue="pro"
            items={[
              { value: "free", label: "Free", description: "One project", trailing: "$0" },
              { value: "pro", label: "Pro", description: "Any number of projects", trailing: "$12" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
