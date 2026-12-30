import type { Meta, StoryObj } from "@storybook/react-vite";
import { Download, Files, FolderKanban, House, Settings, UserPlus } from "lucide-react";
import * as React from "react";
import { expect, screen, waitFor } from "storybook/test";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
  AppShell,
  Avatar,
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTrigger,
  Field,
  Form,
  IconButton,
  Input,
  Meter,
  MultiCombobox,
  NumberField,
  PageHeader,
  RadioGroup,
  Receipt,
  Select,
  Separator,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toaster,
  toast,
} from "@/components/ui";

const plans = { solo: 0, pro: 12, team: 20 } as const;
type Plan = keyof typeof plans;

const invoices = [
  { id: "2027-03", date: "1 March 2027", amount: 72 },
  { id: "2027-02", date: "1 February 2027", amount: 72 },
  { id: "2027-01", date: "1 January 2027", amount: 60 },
];

const people = [
  { name: "Inés Duarte", email: "ines@example.com", role: "owner" },
  { name: "Tomás Rey", email: "tomas@example.com", role: "editor" },
  { name: "Yuki Mori", email: "yuki@example.com", role: "editor" },
];

const roles = [
  { value: "owner", label: "Owner" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];

function PlanTab() {
  const [saved, setSaved] = React.useState<{ plan: Plan; seats: number }>({ plan: "pro", seats: 6 });
  const [plan, setPlan] = React.useState<Plan>(saved.plan);
  const [seats, setSeats] = React.useState(saved.seats);
  const [saving, setSaving] = React.useState(false);
  const [paid, setPaid] = React.useState<{ plan: Plan; seats: number }>();
  const total = plans[plan] * (plan === "solo" ? 1 : seats);
  const before = plans[saved.plan] * (saved.plan === "solo" ? 1 : saved.seats);
  const changed = plan !== saved.plan || seats !== saved.seats;

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="flex flex-col gap-5">
        <Card>
          <CardHeader>
            <CardTitle as="h2">Plan</CardTitle>
            <CardDescription>A change starts today. You only pay for the days that are left.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <RadioGroup
              hideLabel
              label="Plan"
              variant="card"
              value={plan}
              onValueChange={(value) => setPlan(value as Plan)}
              className="md:grid-cols-3"
              items={[
                { value: "solo", label: "Solo", description: "One person, three projects", trailing: "$0" },
                { value: "pro", label: "Pro", description: "Any number of projects", trailing: "$12" },
                { value: "team", label: "Team", description: "Roles and an audit log", trailing: "$20" },
              ]}
            />
            <Field label="Seats" description="Each person who can edit needs one." disabled={plan === "solo"}>
              <NumberField
                min={3}
                max={50}
                value={plan === "solo" ? 1 : seats}
                onValueChange={(value) => setSeats(value ?? 3)}
              />
            </Field>
          </CardContent>
          <CardFooter className="flex-wrap">
            <p aria-live="polite" className="type-small text-muted-foreground">
              <strong className="type-subheading me-1.5 text-foreground">${total}</strong>a month
              {changed && `, instead of $${before}`}
            </p>
            <Button
              className="ms-auto"
              disabled={!changed}
              loading={saving}
              onClick={() => {
                setSaving(true);
                setTimeout(() => {
                  setSaving(false);
                  setSaved({ plan, seats });
                  setPaid({ plan, seats: plan === "solo" ? 1 : seats });
                  toast.success("Plan changed", { description: `The next invoice is $${total}.` });
                }, 700);
              }}
            >
              Change plan
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">Invoices</CardTitle>
          </CardHeader>
          <Table label="Invoices" className="mt-2">
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>State</TableHead>
                <TableHead align="end">Amount</TableHead>
                <TableHead className="w-16">
                  <span className="sr-only">File</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="whitespace-nowrap">{invoice.date}</TableCell>
                  <TableCell>
                    <Badge tone="success">Paid</Badge>
                  </TableCell>
                  <TableCell align="end">${invoice.amount}.00</TableCell>
                  <TableCell className="py-1.5">
                    <IconButton
                      size="sm"
                      label={`Download the invoice of ${invoice.date}`}
                      tooltip={false}
                      icon={<Download />}
                      onClick={() => toast(`Invoice ${invoice.id} downloaded`)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <div className="flex flex-col gap-5">
        {paid && (
          <Receipt
            key={`${paid.plan}-${paid.seats}`}
            className="mx-auto"
            title="Plan changed"
            note="Studio Norte, 14 March 2027"
            lines={[
              {
                count: paid.seats,
                label: paid.plan === "team" ? "Team seat" : paid.plan === "pro" ? "Pro seat" : "Solo",
                amount: `$${plans[paid.plan] * paid.seats}.00`,
              },
            ]}
            total={`$${plans[paid.plan] * paid.seats}.00`}
            totalLabel="A month"
            code={`SN-2027-${paid.seats}`}
            onTake={() => setPaid(undefined)}
            takeLabel="Take it away"
          />
        )}
        <Card>
          <CardHeader>
            <CardTitle as="h2">This month</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Meter
              label="Build minutes"
              value={1860}
              max={3000}
              format={(value) => `${value.toLocaleString("en")} of 3,000`}
            />
            <Meter label="Storage" value={46} max={50} limit={45} format={(value) => `${value} of 50 GB`} />
            <Meter label="Traffic" value={212} max={1000} format={(value) => `${value} of 1,000 GB`} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle as="h2">Payment</CardTitle>
            <CardAction>
              <Dialog>
                <DialogTrigger
                  render={
                    <Button size="sm" variant="outline">
                      Change
                    </Button>
                  }
                />
                <DialogContent
                  title="Change the card"
                  description="We charge $1 to check it, and give it back."
                >
                  <Form>
                    <Field label="Card number" name="number">
                      <Input
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="1234 1234 1234 1234"
                        required
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expires" name="expires">
                        <Input inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" required />
                      </Field>
                      <Field label="Security code" name="code">
                        <Input inputMode="numeric" autoComplete="cc-csc" placeholder="123" required />
                      </Field>
                    </div>
                    <DialogFooter>
                      <DialogClose render={<Button variant="outline">Cancel</Button>} />
                      <Button type="submit">Save card</Button>
                    </DialogFooter>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="type-label">Card ending in 4410</p>
            <p className="type-small text-muted-foreground">Expires in September 2028</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PeopleTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle as="h2">People</CardTitle>
        <CardDescription>3 of 6 seats in use</CardDescription>
        <CardAction>
          <Dialog>
            <DialogTrigger
              render={
                <Button size="sm">
                  <UserPlus /> Invite
                </Button>
              }
            />
            <DialogContent
              title="Invite people"
              description="They get an email with a link that works for a week."
            >
              <Field label="Who">
                <MultiCombobox
                  placeholder="Name"
                  items={[
                    { value: "sam", label: "Sam Okafor", description: "sam@example.com" },
                    { value: "lena", label: "Lena Vogt", description: "lena@example.com" },
                    { value: "noor", label: "Noor Haddad", description: "noor@example.com" },
                  ]}
                />
              </Field>
              <Field label="Role">
                <Select items={roles} defaultValue="editor" />
              </Field>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <DialogClose
                  render={<Button>Send invites</Button>}
                  onClick={() => toast.success("Invites sent")}
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-separator">
          {people.map((person) => (
            <li key={person.email} className="flex flex-wrap items-center gap-3 py-3.5">
              <Avatar name={person.name} decorative />
              <div className="min-w-40 flex-1">
                <p className="type-label">{person.name}</p>
                <p className="type-caption text-muted-foreground">{person.email}</p>
              </div>
              <Select
                size="sm"
                aria-label={`Role of ${person.name}`}
                items={roles}
                defaultValue={person.role}
                disabled={person.role === "owner"}
                className="w-32"
              />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function GeneralTab() {
  return (
    <div className="flex max-w-180 flex-col gap-5">
      <Card>
        <CardHeader>
          <CardTitle as="h2">Notifications</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Switch position="end" defaultChecked label="Invoices" description="When a new one is ready." />
          <Separator />
          <Switch position="end" defaultChecked label="Limits" description="At 80% and at 100% of a limit." />
          <Separator />
          <Switch position="end" label="Product news" description="Once a month at most." />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle as="h2">Delete this workspace</CardTitle>
          <CardDescription>All projects, files and invoices go with it.</CardDescription>
          <CardAction>
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <Button size="sm" variant="destructive">
                    Delete
                  </Button>
                }
              />
              <AlertDialogContent
                title="Delete “Studio Norte”?"
                description="Its 8 projects and 41 GB of files are deleted for all three people. This can't be undone."
                action="Delete workspace"
              />
            </AlertDialog>
          </CardAction>
        </CardHeader>
        <CardContent className="pt-0" />
      </Card>
    </div>
  );
}

function Billing() {
  return (
    <>
      <AppShell
        brand="Studio Norte"
        foldable
        currentPath="/settings"
        nav={[
          {
            items: [
              { label: "Home", href: "/", icon: <House /> },
              { label: "Projects", href: "/projects", icon: <FolderKanban />, badge: 8 },
              { label: "Files", href: "/files", icon: <Files /> },
              { label: "Settings", href: "/settings", icon: <Settings /> },
            ],
          },
        ]}
        sidebarFooter={
          <div className="flex items-center gap-2.5 px-2">
            <Avatar name="Inés Duarte" size="sm" decorative />
            <span className="type-small min-w-0 flex-1 truncate">Inés Duarte</span>
          </div>
        }
      >
        <PageHeader title="Settings" />
        <Tabs defaultValue="plan">
          <TabsList label="Settings">
            <TabsTrigger value="plan">Plan and payment</TabsTrigger>
            <TabsTrigger value="people">People</TabsTrigger>
            <TabsTrigger value="general">General</TabsTrigger>
          </TabsList>
          <TabsContent value="plan">
            <PlanTab />
          </TabsContent>
          <TabsContent value="people">
            <PeopleTab />
          </TabsContent>
          <TabsContent value="general">
            <GeneralTab />
          </TabsContent>
        </Tabs>
      </AppShell>
      <Toaster />
    </>
  );
}

const meta = {
  title: "Examples/Billing",
  component: Billing,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", theme: "enqop" },
} satisfies Meta<typeof Billing>;
export default meta;

/** The page every product needs, built from parts only. There is no custom CSS in it. */
export const Page: StoryObj<typeof meta> = { name: "Billing" };

export const Test: StoryObj<typeof meta> = {
  tags: ["!dev"],
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole("button", { name: "Change plan" });
    await expect(save).toBeDisabled();
    await userEvent.click(canvas.getByRole("radio", { name: /Team/ }));
    await expect(canvas.getByText(/instead of \$72/)).toBeVisible();
    await userEvent.click(save);
    await waitFor(() => expect(screen.getByText("The next invoice is $120.")).toBeVisible(), {
      timeout: 3000,
    });
  },
};
