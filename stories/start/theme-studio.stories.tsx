import {
  Badge,
  Button,
  Card,
  CardContent,
  CodeBlock,
  Field,
  Input,
  Select,
  Slider,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Theme,
  ToggleGroup,
} from "@enqop/ui";
import { checkTheme, createTheme, parseColor, readTokens, type ThemeOptions, toHex } from "@enqop/ui/theme";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Check, Dices } from "lucide-react";
import * as React from "react";
import { expect } from "storybook/test";
import defaultsCss from "../../src/styles/tokens.css?raw";
import { Specimen } from "./specimen";

const defaults = readTokens(defaultsCss, () => true);

const sans = "ui-sans-serif, system-ui, sans-serif";
const fonts: Record<string, { label: string; display: string; body: string; weight: number }> = {
  enqop: {
    label: "Anybody + Instrument Sans",
    display: `"Anybody", ${sans}`,
    body: `"Instrument Sans", ${sans}`,
    weight: 620,
  },
  dusk: {
    label: "Jost + Atkinson Hyperlegible",
    display: `"Jost", ${sans}`,
    body: `"Atkinson Hyperlegible Next", ${sans}`,
    weight: 500,
  },
  enamel: {
    label: "Special Gothic Condensed",
    display: `"Special Gothic", ${sans}`,
    body: `"Special Gothic", ${sans}`,
    weight: 600,
  },
  relay: {
    label: "Martian Mono + Funnel Sans",
    display: `"Martian Mono", monospace`,
    body: `"Funnel Sans", ${sans}`,
    weight: 560,
  },
  system: { label: "The device's own", display: sans, body: sans, weight: 700 },
};

type Options = Required<Omit<ThemeOptions, "fonts" | "displayWeight">> & { font: string };

const first: Options = {
  name: "my-theme",
  primary: "#0b6e4f",
  signal: "#ffb238",
  tint: 0.6,
  shape: "round",
  corner: "squircle",
  depth: "soft",
  border: "hairline",
  density: "regular",
  motion: "regular",
  font: "dusk",
};

const choices = {
  shape: ["square", "crisp", "soft", "round", "pill"],
  corner: ["round", "squircle", "bevel", "notch"],
  depth: ["flat", "soft", "hard"],
  border: ["hairline", "bold"],
  density: ["compact", "regular", "roomy"],
  motion: ["quick", "regular", "springy"],
} as const;

const pick = <Value,>(values: readonly Value[]) => values[Math.floor(Math.random() * values.length)] as Value;

function surprise(): Options {
  const hue = Math.random() * 360;
  const oklch = (l: number, c: number, h: number) =>
    toHex(parseColor(`oklch(${l} ${c} ${h % 360})`) ?? { l, c, h, a: 1 });
  return {
    name: "my-theme",
    primary: oklch(0.32 + Math.random() * 0.28, 0.04 + Math.random() * 0.14, hue),
    signal: oklch(0.68 + Math.random() * 0.2, 0.14 + Math.random() * 0.05, hue + 110 + Math.random() * 140),
    tint: Math.round(Math.random() * 10) / 10,
    shape: pick(choices.shape),
    corner: pick(choices.corner),
    depth: pick(choices.depth),
    border: pick(choices.border),
    density: pick(choices.density),
    motion: pick(choices.motion),
    font: pick(Object.keys(fonts)),
  };
}

function ColorField({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [text, setText] = React.useState(value);
  const [from, setFrom] = React.useState(value);
  if (from !== value) {
    setFrom(value);
    setText(value);
  }
  const change = (next: string) => {
    setText(next);
    const color = parseColor(next);
    if (!color) return;
    setFrom(toHex(color));
    onChange(toHex(color));
  };
  return (
    <Field
      label={label}
      description={description}
      error={parseColor(text) ? undefined : "Write it as #0b6e4f or oklch(0.5 0.1 160)."}
    >
      <Input
        value={text}
        spellCheck={false}
        onValueChange={change}
        trailing={
          <span
            className="pointer-events-auto relative size-7 overflow-clip rounded-sm border border-input"
            style={{ background: value }}
          >
            <input
              type="color"
              aria-label={`Pick the ${label.toLowerCase()} colour`}
              value={value}
              onChange={(event) => change(event.target.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </span>
        }
      />
    </Field>
  );
}

function ThemeStudio() {
  const [options, setOptions] = React.useState(first);
  const [mode, setMode] = React.useState("light");
  const set = <Key extends keyof Options>(key: Key, value: Options[Key]) =>
    setOptions((now) => ({ ...now, [key]: value }));

  const { css, findings } = React.useMemo(() => {
    const { font, ...rest } = options;
    const { display, body, weight } = fonts[font] as (typeof fonts)[string];
    const css = createTheme({
      ...rest,
      name: rest.name || "my-theme",
      fonts: { display, body },
      displayWeight: weight,
    });
    return {
      css,
      findings: checkTheme(
        readTokens(css, () => true),
        defaults,
      ),
    };
  }, [options]);
  const valid = /^[a-z][a-z0-9-]*$/.test(options.name);

  return (
    <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-[22rem_minmax(0,1fr)]">
      {/* The preview uses its own name, so it can't collide with a theme that is already loaded. */}
      <style>{css.replace(/\[data-theme="[^"]+"\]/, '[data-theme="studio"]')}</style>
      <aside className="flex flex-col gap-6 border-separator bg-card px-5 py-7 max-lg:border-b lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-e">
        <div>
          <h1 className="type-heading">Theme studio</h1>
          <p className="type-small mt-1.5 text-muted-foreground">
            Two colours and a few choices make a whole theme. Contrast is worked out for you, in light and in
            dark.
          </p>
        </div>
        <Button variant="signal" onClick={() => setOptions({ ...surprise(), name: options.name })}>
          <Dices /> Surprise me
        </Button>
        <Field label="Name" error={valid ? undefined : "Lowercase letters, digits and hyphens."}>
          <Input value={options.name} onValueChange={(value) => set("name", value)} spellCheck={false} />
        </Field>
        <ColorField
          label="Primary"
          description="The main action. Greys lean toward it."
          value={options.primary}
          onChange={(value) => set("primary", value)}
        />
        <ColorField
          label="Signal"
          description="What is current or live, and nothing else."
          value={options.signal}
          onChange={(value) => set("signal", value)}
        />
        <Slider
          label="Tint of the greys"
          value={options.tint}
          min={0}
          max={1}
          step={0.1}
          format={(value) => `${Math.round(value * 100)}%`}
          onValueChange={(value) => set("tint", value)}
        />
        <Field label="Type">
          <Select
            value={options.font}
            onValueChange={(value) => value && set("font", value)}
            items={Object.entries(fonts).map(([value, { label }]) => ({ value, label }))}
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          {(Object.keys(choices) as (keyof typeof choices)[]).map((key) => (
            <Field key={key} label={key.replace(/^./, (letter) => letter.toUpperCase())}>
              <Select
                value={options[key]}
                onValueChange={(value) => value && set(key, value as never)}
                items={choices[key].map((value) => ({
                  value,
                  label: value.replace(/^./, (letter) => letter.toUpperCase()),
                }))}
              />
            </Field>
          ))}
        </div>
      </aside>

      <main className="min-w-0 p-4 sm:p-8">
        <Tabs defaultValue="preview">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <TabsList label="Theme">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="css">CSS</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-4">
              {findings.length === 0 ? (
                <Badge tone="success">
                  <Check /> Contrast passes
                </Badge>
              ) : (
                <Badge tone="destructive">{findings.length} to fix</Badge>
              )}
              <ToggleGroup
                label="Mode"
                size="sm"
                value={mode}
                onValueChange={setMode}
                items={[
                  { value: "light", label: "Light" },
                  { value: "dark", label: "Dark" },
                ]}
              />
            </div>
          </div>
          <TabsContent value="preview">
            <Theme name="studio" mode={mode as "light" | "dark"} className="rounded-surface p-5 sm:p-9">
              <Specimen />
            </Theme>
          </TabsContent>
          <TabsContent value="css" className="flex flex-col gap-5">
            <CodeBlock
              title={`src/styles/${options.name || "my-theme"}.css`}
              code={css}
              lineNumbers={false}
            />
            <Card>
              <CardContent>
                <p>
                  Save it, import it after <code>@enqop/ui/styles.css</code>, and put{" "}
                  <code>data-theme="{options.name || "my-theme"}"</code> on <code>&lt;html&gt;</code>. If you
                  picked a type pair that isn't installed, load those fonts too.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

const meta = {
  title: "Start/Theme studio",
  component: ThemeStudio,
  tags: ["!autodocs", "!manifest"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof ThemeStudio>;
export default meta;

/** Make a theme, look at it in both modes and copy the file. */
export const Studio: StoryObj<typeof meta> = { name: "Theme studio" };

export const Test: StoryObj<typeof meta> = {
  tags: ["!dev"],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Surprise me" }));
    await expect(canvas.getByText("Contrast passes")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "CSS" }));
    await expect(await canvas.findByText("src/styles/my-theme.css")).toBeVisible();
  },
};
