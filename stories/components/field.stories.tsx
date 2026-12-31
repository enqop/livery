import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtSign } from "lucide-react";
import * as React from "react";
import { expect, fn, waitFor } from "storybook/test";
import {
  Button,
  Checkbox,
  Field,
  Fieldset,
  Form,
  Input,
  PasswordInput,
  RadioGroup,
  Select,
  Textarea,
} from "@/components/ui";

const meta = {
  title: "Forms/Field",
  component: Field,
  subcomponents: { Fieldset, Form },
  args: {
    label: "Email",
    description: "We send receipts here.",
    children: <Input type="email" name="email" />,
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-[min(26rem,86vw)]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Email" })).toHaveAccessibleDescription(
      "We send receipts here.",
    );
  },
};

export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Field label="Project name" description="Lowercase letters and hyphens.">
        <Input defaultValue="atlas-web" />
      </Field>
      <Field label="Custom domain" error="We can't find a DNS record for this domain. Add the CNAME first.">
        <Input defaultValue="atlas.example" />
      </Field>
      <Field label="Team" optional>
        <Input placeholder="Platform" />
      </Field>
      <Field label="Region" description="It can't be changed after the first deploy." disabled>
        <Input defaultValue="Frankfurt" />
      </Field>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Custom domain" })).toBeInvalid();
  },
};

const submit = fn();

/** Nothing is checked until it is sent. Then focus goes to the first problem. */
export const SignUp: Story = {
  render: function SignUpForm() {
    const [errors, setErrors] = React.useState<Record<string, string>>({});
    return (
      <Form
        errors={errors}
        onFormSubmit={(values) => {
          submit(values);
          if (values.email === "taken@example.com")
            setErrors({ email: "This address already has an account." });
        }}
      >
        <Field label="Email" name="email">
          <Input type="email" required autoComplete="email" leading={<AtSign />} />
        </Field>
        <Field label="Password" name="password" description="At least 12 characters.">
          <PasswordInput required minLength={12} autoComplete="new-password" />
        </Field>
        <Checkbox name="news" label="Tell me when a new lesson comes out" />
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </Form>
    );
  },
  play: async ({ canvas, userEvent, step }) => {
    const email = canvas.getByRole("textbox", { name: "Email" });
    await step("shows what is missing and moves focus there", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Create account" }));
      await waitFor(() => expect(email).toHaveFocus());
      await expect(email).toBeInvalid();
      await expect(submit).not.toHaveBeenCalled();
    });
    await step("shows an error from the server on its field", async () => {
      await userEvent.type(email, "taken@example.com");
      await userEvent.type(canvas.getByLabelText("Password"), "correct horse battery");
      await userEvent.click(canvas.getByRole("button", { name: "Create account" }));
      await waitFor(() => expect(email).toHaveAccessibleDescription("This address already has an account."));
    });
  },
};

/** Groups with a title of their own, for forms with more than one subject. */
export const Groups: Story = {
  render: () => (
    <Form>
      <Fieldset legend="Check" description="What we ask your service, and how often.">
        <Field label="Address" name="url">
          <Input type="url" defaultValue="https://atlas.example/health" />
        </Field>
        <Field label="Every" name="interval">
          <Select
            defaultValue="60"
            items={[
              { value: "30", label: "30 seconds" },
              { value: "60", label: "1 minute" },
              { value: "300", label: "5 minutes" },
            ]}
          />
        </Field>
      </Fieldset>
      <Fieldset legend="When it fails">
        <RadioGroup
          label="Tell"
          name="notify"
          defaultValue="oncall"
          items={[
            { value: "oncall", label: "Whoever is on call" },
            { value: "team", label: "The whole team" },
          ]}
        />
        <Field label="Note for the person who gets it" name="note" optional>
          <Textarea placeholder="Restart the worker first." />
        </Field>
      </Fieldset>
      <Button type="submit" className="self-start">
        Add check
      </Button>
    </Form>
  ),
};
