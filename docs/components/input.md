# Input

One line of text.

**Use** inside `Field`. Set `type`, `inputMode` and `autoComplete`, so phones show the right
keyboard and browsers can fill it in. Make it as wide as the answer is long.

```tsx
import { Input, PasswordInput } from "@/components/ui/input";
```

| Prop | Type | |
| --- | --- | --- |
| `value` | `string \| number \| readonly string[]` |  |
| `defaultValue` | `string \| number \| readonly string[]` |  |
| `onValueChange` | `(value: string) => void` | Receives the text. `onChange` works too and receives the event. |
| `leading` | `React.ReactNode` | An icon or a short unit inside the box, before the text. |
| `trailing` | `React.ReactNode` | An icon, a unit or an `IconButton size="sm"` inside the box, after the text. |
| `className` | `string` |  |

## PasswordInput

A password with a button that shows it.

**Use** `autoComplete="current-password"` to sign in and `"new-password"` to choose one.
Don't block pasting.

## Examples

### Basic

```tsx
<Field label="Full name" className="w-80">
  <Input placeholder="Ada Lovelace" />
</Field>
```

### Leading and trailing

Units and icons stay out of the value.

```tsx
<div className="flex w-80 flex-col gap-6">
  <Field label="Search lessons" hideLabel>
    <Input type="search" placeholder="Search lessons" leading={<Search />} />
  </Field>
  <Field label="Timeout">
    <Input
      inputMode="numeric"
      defaultValue="30"
      trailing={<span className="type-small pe-2">sec</span>}
    />
  </Field>
  <Field label="Webhook address">
    <Input
      readOnly
      defaultValue="https://atlas.example/hooks/8f2"
      trailing={<IconButton size="sm" label="Copy address" icon={<Copy />} />}
    />
  </Field>
</div>
```

### Password

```tsx
<Field label="Password" className="w-80">
  <PasswordInput defaultValue="correct horse" autoComplete="current-password" />
</Field>
```
