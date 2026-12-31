import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Activity,
  ArrowRight,
  BellOff,
  BookText,
  Boxes,
  Ellipsis,
  Gauge,
  Link2,
  RotateCcw,
  Search,
  Siren,
  UserPlus,
  Users,
} from "lucide-react";
import * as React from "react";
import { expect, screen, waitFor, within } from "storybook/test";
import {
  Alert,
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
  AppShell,
  Avatar,
  Badge,
  BlockChart,
  Button,
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
  ColorModeButton,
  CommandPalette,
  DescriptionList,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  Input,
  Journey,
  Kbd,
  LineChart,
  Meter,
  Orb,
  type OrbState,
  PageHeader,
  Sheet,
  SheetContent,
  Sparkline,
  Stat,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Timeline,
  type TimelineItem,
  Toaster,
  ToggleGroup,
  toast,
} from "@/components/ui";

const times = Array.from({ length: 37 }, (_, index) => {
  const minutes = 2 * 60 + index * 2;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});
const noise = (index: number, size: number) =>
  Math.round(Math.sin(index * 2.7) * size + Math.cos(index * 1.3) * size);
const p50 = times.map((_, index) => 84 + noise(index, 4) + Math.max(0, index - 30) * 12);
const p95 = times.map((_, index) => 206 + noise(index, 11) + Math.round(Math.max(0, index - 29) ** 2 * 18));

const services = [
  {
    name: "checkout",
    owner: "Payments",
    state: "Failing",
    tone: "destructive",
    errors: 31.4,
    load: [8, 9, 8, 9, 14, 26, 31],
  },
  {
    name: "orders",
    owner: "Payments",
    state: "Slow",
    tone: "warning",
    errors: 1.2,
    load: [1, 1, 1, 1, 1, 2, 2],
  },
  {
    name: "catalog",
    owner: "Storefront",
    state: "Healthy",
    tone: "success",
    errors: 0.02,
    load: [2, 1, 2, 2, 1, 2, 1],
  },
  {
    name: "accounts",
    owner: "Identity",
    state: "Healthy",
    tone: "success",
    errors: 0.05,
    load: [1, 2, 1, 1, 2, 1, 1],
  },
  {
    name: "mailer",
    owner: "Growth",
    state: "Healthy",
    tone: "success",
    errors: 0,
    load: [0, 0, 1, 0, 0, 0, 0],
  },
] as const;

/** Failed requests of checkout, by zone and machine. The new version is on all of them. */
const failing = [
  [31, 28, 34, 30],
  [29, 36, 33, 27],
  [32, 30, 38, 29],
];

const start: TimelineItem[] = [
  { time: "03:06", title: "Yuki Mori was called", description: "Second in line, no answer yet" },
  {
    time: "03:04",
    tone: "destructive",
    title: "checkout stopped taking payments",
    description: "31% of requests fail",
  },
  { time: "02:59", tone: "warning", title: "Response time passed the objective" },
  { time: "02:58", title: "Deploy 8f2c1a finished", description: "Move card tokens to the new vault" },
];

const steps: readonly [OrbState, string][] = [
  ["reading", "Reading the logs of checkout"],
  ["searching", "Comparing with 38 old incidents"],
  ["writing", "Writing down what it found"],
];

/** An agent that works beside the people. It says what it does, and then what it knows. */
function Assistant() {
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    if (step >= steps.length) return;
    const timer = setTimeout(() => setStep(step + 1), 3200);
    return () => clearTimeout(timer);
  }, [step]);
  const [state, label] = steps[step] ?? [];
  return (
    <Card>
      <CardHeader>
        <CardTitle as="h2">Assistant</CardTitle>
        {!state && (
          <CardAction>
            <Button size="sm" variant="ghost" onClick={() => setStep(0)}>
              Look again
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="min-h-20">
        {state ? (
          <Orb state={state} label={label} size={32} />
        ) : (
          <p className="enter">
            Deploy 8f2c1a reads card tokens from the new vault, and the vault refuses 31% of them. A rollback
            would stop it.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function Operations() {
  const [events, setEvents] = React.useState(start);
  const [owner, setOwner] = React.useState<string>();
  const [rolling, setRolling] = React.useState(false);
  const [period, setPeriod] = React.useState("hour");
  const [palette, setPalette] = React.useState(false);
  const [open, setOpen] = React.useState<(typeof services)[number]>();
  const from = period === "hour" ? 6 : 21;

  const log = (item: TimelineItem) =>
    setEvents((before) => [
      item,
      ...before.map((entry) => (entry.tone === "signal" ? { ...entry, tone: undefined } : entry)),
    ]);
  const take = () => {
    setOwner("Inés Duarte");
    log({ time: "03:09", title: "Inés Duarte took the incident" });
    toast.success("It's yours", { description: "Yuki won't be called again." });
  };
  const rollBack = () => {
    setRolling(true);
    log({
      time: "03:12",
      tone: "signal",
      title: "Rolling back to 7e90b1",
      description: "4 of 12 machines done",
    });
  };

  return (
    <>
      <AppShell
        brand="Nightdesk"
        foldable
        currentPath="/incidents/214"
        nav={[
          {
            items: [
              { label: "Incidents", href: "/incidents", icon: <Siren />, badge: 1 },
              { label: "Services", href: "/services", icon: <Boxes /> },
              { label: "Traffic", href: "/traffic", icon: <Activity /> },
              { label: "Objectives", href: "/objectives", icon: <Gauge /> },
            ],
          },
          {
            label: "Team",
            items: [
              { label: "On call", href: "/on-call", icon: <Users /> },
              { label: "Runbooks", href: "/runbooks", icon: <BookText /> },
            ],
          },
        ]}
        sidebarTop={
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start font-normal text-muted-foreground"
            onClick={() => setPalette(true)}
          >
            <Search /> Search <Kbd keys="mod+k" className="ms-auto" />
          </Button>
        }
        sidebarFooter={
          <div className="flex items-center gap-2.5 px-2">
            <Avatar name="Inés Duarte" size="sm" decorative />
            <span className="type-small min-w-0 flex-1 truncate">Inés Duarte</span>
            <ColorModeButton size="sm" />
          </div>
        }
      >
        <PageHeader
          breadcrumb={[{ label: "Incidents", href: "#incidents" }, { label: "214" }]}
          title="Payments are failing"
          status={
            <Badge tone="signal" dot>
              {rolling ? "Rolling back" : owner ? "Being worked on" : "Nobody on it"}
            </Badge>
          }
          actions={
            <>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<IconButton label="More" icon={<Ellipsis />} variant="outline" />}
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem icon={<UserPlus />}>Add someone</DropdownMenuItem>
                  <DropdownMenuItem icon={<Link2 />} onClick={() => toast("Link copied")}>
                    Copy link
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem icon={<BellOff />}>Mute for an hour</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              {owner ? (
                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button loading={rolling}>
                        <RotateCcw /> Roll back
                      </Button>
                    }
                  />
                  <AlertDialogContent
                    tone="default"
                    title="Roll checkout back to 7e90b1?"
                    description="All 12 machines get the version from yesterday, two at a time. It takes about three minutes. Card tokens saved since 02:58 stay valid."
                    action="Roll back"
                    onAction={rollBack}
                  />
                </AlertDialog>
              ) : (
                <Button onClick={take}>Take it</Button>
              )}
            </>
          }
        />

        {!rolling && (
          <Alert tone="info" title="It started a minute after deploy 8f2c1a" className="mb-5">
            The last three incidents that began right after a deploy ended with a rollback.
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="flex flex-col gap-5">
            <Card>
              <CardContent className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
                <Stat
                  label="Failed payments"
                  value="1,204"
                  change="+1,171"
                  trend="bad"
                  note="in ten minutes"
                />
                <Stat
                  label="Requests that fail"
                  value="31.4"
                  unit="%"
                  change="+31%"
                  trend="bad"
                  note="since 02:58"
                />
                <Stat
                  label="Error budget left"
                  value="6"
                  unit="min"
                  note="of 43 this month"
                  chart={<Meter hideLabel label="Error budget left" value={14} limit={25} danger="below" />}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle as="h2">Response time</CardTitle>
                <CardAction>
                  <ToggleGroup
                    label="Period"
                    size="sm"
                    value={period}
                    onValueChange={setPeriod}
                    items={[
                      { value: "hour", label: "1 hour" },
                      { value: "half", label: "30 min" },
                    ]}
                  />
                </CardAction>
              </CardHeader>
              <CardContent>
                <LineChart
                  hideLabel
                  label="Response time of checkout in ms"
                  x={times.slice(from)}
                  series={[
                    { name: "p95", values: p95.slice(from) },
                    { name: "p50", values: p50.slice(from) },
                  ]}
                  limit={{ value: 500, label: "Objective" }}
                  events={[{ at: 29 - from, label: "Deploy 8f2c1a" }]}
                  height="15rem"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle as="h2">Machines of checkout</CardTitle>
              </CardHeader>
              <CardContent>
                <BlockChart
                  hideLabel
                  label="Failed requests by zone and machine"
                  rows={["Zone A", "Zone B", "Zone C"]}
                  columns={["01", "02", "03", "04"]}
                  values={rolling ? [...failing.slice(0, 2), [1, 0, 2, 1]] : failing}
                  max={40}
                  rise={1.8}
                  limit={{ value: 5, label: "the limit of" }}
                  format={(value) => `${value}%`}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle as="h2">Services</CardTitle>
              </CardHeader>
              <Table label="Services" className="mt-2">
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>State</TableHead>
                    <TableHead align="end">Errors</TableHead>
                    <TableHead className="w-32">Last hour</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.name} selected={service === open}>
                      <TableCell>
                        <Button variant="link" onClick={() => setOpen(service)}>
                          {service.name}
                        </Button>
                        <span className="type-caption block text-muted-foreground">{service.owner}</span>
                      </TableCell>
                      <TableCell>
                        <Badge tone={service.tone} dot>
                          {service.state}
                        </Badge>
                      </TableCell>
                      <TableCell align="end">{service.errors}%</TableCell>
                      <TableCell>
                        <Sparkline
                          className="h-6"
                          domain={[0, 32]}
                          values={[...service.load]}
                          label={`Share of failed requests of ${service.name}, now ${service.errors}%`}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>

          <div className="flex flex-col gap-5">
            {rolling ? (
              <Card className="enter">
                <CardContent>
                  <Journey
                    label="Rollback of checkout"
                    from={{ name: "8f2c1a", note: "Failing" }}
                    to={{ name: "7e90b1", note: "Yesterday" }}
                    value={33}
                    icon={<ArrowRight />}
                    figure="4 of 12"
                    caption="machines are back"
                  />
                </CardContent>
              </Card>
            ) : (
              <Assistant />
            )}
            <Card>
              <CardHeader>
                <CardTitle as="h2">What happened</CardTitle>
              </CardHeader>
              <CardContent>
                <Timeline items={events} />
              </CardContent>
              <form
                className="flex gap-2 border-separator border-t p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  const field = event.currentTarget.elements.namedItem("note") as HTMLInputElement;
                  if (field.value) log({ time: "03:10", title: field.value, description: "Inés Duarte" });
                  field.value = "";
                }}
              >
                <Input
                  name="note"
                  aria-label="Note"
                  placeholder="Write down what you see"
                  autoComplete="off"
                />
                <Button type="submit" variant="outline">
                  Add
                </Button>
              </form>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle as="h2">Details</CardTitle>
              </CardHeader>
              <CardContent className="pt-1 pb-3">
                <DescriptionList
                  items={[
                    { term: "Lead", description: owner ?? "Nobody yet" },
                    { term: "Started", description: "03:04" },
                    { term: "Affected", description: "All customers" },
                    { term: "Version", description: <code>8f2c1a</code> },
                  ]}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </AppShell>

      <Sheet open={open !== undefined} onOpenChange={(next) => !next && setOpen(undefined)}>
        <SheetContent title={open?.name ?? "Service"} description={open && `Owned by ${open.owner}`}>
          {open && (
            <div className="flex flex-col gap-6">
              <Sparkline
                className="h-20"
                values={[...open.load]}
                domain={[0, 32]}
                label={`Share of failed requests of ${open.name}`}
              />
              <DescriptionList
                items={[
                  {
                    term: "State",
                    description: (
                      <Badge tone={open.tone} dot>
                        {open.state}
                      </Badge>
                    ),
                  },
                  { term: "Errors", description: `${open.errors}%` },
                  { term: "Machines", description: "12 in Frankfurt" },
                  { term: "Last deploy", description: "02:58 today" },
                ]}
              />
            </div>
          )}
        </SheetContent>
      </Sheet>

      <CommandPalette
        open={palette}
        onOpenChange={setPalette}
        groups={[
          {
            label: "This incident",
            items: [
              { label: "Take it", icon: <UserPlus />, keywords: ["assign", "own"], onSelect: take },
              { label: "Copy link", icon: <Link2 />, onSelect: () => toast("Link copied") },
            ],
          },
          {
            label: "Services",
            items: services.map((service) => ({
              label: service.name,
              icon: <Boxes />,
              hint: service.owner,
              onSelect: () => setOpen(service),
            })),
          },
        ]}
      />
      <Toaster />
    </>
  );
}

const meta = {
  title: "Examples/Operations",
  component: Operations,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", theme: "relay" },
} satisfies Meta<typeof Operations>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Three in the morning, one incident. Dense, but it says first what matters and what to do. */
export const Page: Story = { name: "Operations" };

/** The same page after the first two decisions. */
export const RollingBack: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Take it" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Roll back" }));
    await userEvent.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Roll back" }),
    );
    await waitFor(() => expect(canvas.getByText("Rolling back to 7e90b1")).toBeVisible());
    await waitFor(() => expect(body.queryByRole("alertdialog")).toBeNull());
    await expect(canvas.getByText("Rolling back")).toBeVisible();
  },
};
