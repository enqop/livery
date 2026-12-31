# Field

Gives one control its label, its hint and its error, and connects all three for screen readers.

```tsx
<Field label="Email" description="We send receipts here." error={errors.email}>
  <Input type="email" name="email" required />
</Field>
```

**Use** around every `Input`, `Textarea`, `Select`, `Combobox`, `NumberField` and
`OtpField`. Without `error` it shows the browser's own message when a `required` or `type`
rule fails.

**Avoid** it around `Checkbox`, `Switch`, `RadioGroup`, `CheckboxGroup` and `Slider`: they
take their own `label`. Don't put the hint in the placeholder; it disappears when people start typing.

```tsx
import { Field, Fieldset, Form } from "@/components/ui/field";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `React.ReactNode` | **Required.** What to enter, as a noun: "Email", "Project name". |
| `description` | `React.ReactNode` | Why it is needed or what it should look like. Shown before anything goes wrong. |
| `error` | `React.ReactNode` | What is wrong and how to fix it. Marks the control as invalid. |
| `optional` | `boolean` | Adds "(optional)" to the label. Mark the few optional fields, not the many required ones. |
| `name` | `string` | The form field's name. `Form` uses it to place the errors from your server. |
| `disabled` | `boolean` |  |
| `hideLabel` | `boolean` | Hides the label, but not from screen readers. For a search box that is obvious from its place. |
| `className` | `string` |  |

## Fieldset

A titled group of fields.

**Use** when a form has more than one subject.

| Prop | Type | |
| --- | --- | --- |
| `legend` | `React.ReactNode` | **Required.** What the fields have in common: "Shipping address". |
| `description` | `React.ReactNode` |  |
| `className` | `string` |  |

## Form

A form that checks its fields when it is submitted and moves focus to the first problem.

Pass `errors={{ email: "…" }}` with messages from the server, by field `name`. Give each
`Field` the same `name`. `onFormSubmit` receives the values as an object.

| Prop | Type | |
| --- | --- | --- |
| `errors` | `BaseForm.Props["errors"]` | Messages from your server, by field `name`. |
| `onFormSubmit` | `BaseForm.Props["onFormSubmit"]` | Receives the values once every field is valid. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Field label="Email" description="We send receipts here.">
  <Input type="email" name="email" />
</Field>
```

### States

```tsx
<div className="flex flex-col gap-6">
  <Field label="Project name" description="Lowercase letters and hyphens.">
    <Input defaultValue="atlas-web" />
  </Field>
  <Field
    label="Custom domain"
    error="We can't find a DNS record for this domain. Add the CNAME first."
  >
    <Input defaultValue="atlas.example" />
  </Field>
  <Field label="Team" optional>
    <Input placeholder="Platform" />
  </Field>
  <Field label="Region" description="It can't be changed after the first deploy." disabled>
    <Input defaultValue="Frankfurt" />
  </Field>
</div>
```

### Sign up

Nothing is checked until it is sent. Then focus goes to the first problem.

```tsx
function SignUpForm() {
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
}
```

### Groups

Groups with a title of their own, for forms with more than one subject.

```tsx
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
```
