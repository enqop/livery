# OtpField

A short code from an email, a text message or an authenticator app.

**Use** inside `Field`. Pasting fills every box, and phones can offer the code from a
message. Submit in `onValueComplete` instead of asking for another press.

```tsx
import { OtpField } from "@/components/ui/otp-field";
```

| Prop | Type | |
| --- | --- | --- |
| `value` | `string` |  |
| `defaultValue` | `string` |  |
| `onValueComplete` | `(value: string) => void` | Called when every box is filled. |
| `length` | `number` | Number of characters. Default: `6`. |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<Field label="Code" description="We sent it to ada@example.com.">
  <OtpField length={6} />
</Field>
```

### Wrong

```tsx
<Field label="Code" error="This code has expired. Ask for a new one.">
  <OtpField length={6} defaultValue="294817" />
</Field>
```
