# Combobox

One choice from a long list, found by typing.

**Use** inside `Field`, for more than fifteen choices: countries, repositories, people.

**Avoid** it for short lists: use `Select`. For several choices use `MultiCombobox`. To run
commands use `CommandPalette`.

```tsx
import { Combobox, MultiCombobox } from "@/components/ui/combobox";
```

| Prop | Type | |
| --- | --- | --- |
| `items` | `readonly Option[]` | **Required.** The choices: `[{ value, label, description?, icon? }]`. |
| `placeholder` | `string` | Default: `"Search"`. |
| `emptyText` | `React.ReactNode` | Shown when nothing matches. Default: `"No matches"`. |
| `name` | `string` |  |
| `required` | `boolean` |  |
| `disabled` | `boolean` |  |
| `aria-label` | `string` | Only needed outside a `Field`. |
| `className` | `string` |  |
| `value` | `string \| null` |  |
| `defaultValue` | `string \| null` |  |
| `onValueChange` | `(value: string \| null) => void` |  |

## MultiCombobox

Several choices from a long list. Each one becomes a chip that can be removed.

**Use** inside `Field`, for labels, people and recipients.

**Avoid** it for fewer than about eight choices: `CheckboxGroup` shows them all at once.

| Prop | Type | |
| --- | --- | --- |
| `items` | `readonly Option[]` | **Required.** The choices: `[{ value, label, description?, icon? }]`. |
| `placeholder` | `string` | Default: `"Search"`. |
| `emptyText` | `React.ReactNode` | Shown when nothing matches. Default: `"No matches"`. |
| `name` | `string` |  |
| `required` | `boolean` |  |
| `disabled` | `boolean` |  |
| `aria-label` | `string` | Only needed outside a `Field`. |
| `className` | `string` |  |
| `value` | `string[]` |  |
| `defaultValue` | `string[]` |  |
| `onValueChange` | `(value: string[]) => void` |  |

## Examples

### Basic

```tsx
const languages = [
  ["ts", "TypeScript"],
  ["js", "JavaScript"],
  ["py", "Python"],
  ["go", "Go"],
  ["rs", "Rust"],
  ["swift", "Swift"],
  ["kt", "Kotlin"],
  ["java", "Java"],
  ["rb", "Ruby"],
  ["php", "PHP"],
  ["ex", "Elixir"],
  ["zig", "Zig"],
  ["c", "C"],
  ["cpp", "C++"],
  ["cs", "C#"],
  ["hs", "Haskell"],
  ["sql", "SQL"],
].map(([value = "", label = ""]) => ({ value, label }));

<Field label="Language" className="w-72">
  <Combobox items={languages} placeholder="Search languages" />
</Field>
```

### Several

Backspace in an empty box removes the last one.

```tsx
<Field label="Reviewers" description="Everyone here has to approve." className="w-96 max-w-full">
  <MultiCombobox
    defaultValue={["ines", "tomas"]}
    placeholder="Search people"
    items={[
      { value: "ines", label: "Inés Duarte", description: "Platform" },
      { value: "tomas", label: "Tomás Rey", description: "Design" },
      { value: "yuki", label: "Yuki Mori", description: "Platform" },
      { value: "sam", label: "Sam Okafor", description: "Security" },
      { value: "lena", label: "Lena Vogt", description: "Data" },
    ]}
  />
</Field>
```
