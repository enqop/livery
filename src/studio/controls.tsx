import { X } from "lucide-react";
import * as React from "react";
import {
  type Amount,
  amounts,
  type Color,
  type CompleteRecipe,
  choices,
  complete,
  parseColor,
  type Recipe,
  toGamut,
  toHex,
  typeface,
  typefaces,
} from "../theme/index.js";
import type { Setting } from "./sections.js";

interface ControlProps {
  recipe: Recipe;
  set: (patch: Partial<Recipe>) => void;
}

/* ---- Numbers ---- */

interface DialProps {
  label: string;
  value: number;
  /** What this value is like, in a word or a number. */
  says: string;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
}

/** A range as tall as a row. The whole row can be dragged. */
function Dial({ label, value, says, min = 0, max = 100, step = 1, onChange }: DialProps) {
  const at = ((value - min) / (max - min)) * 100;
  return (
    <label className="enqop-dial" style={{ "--at": `${at}%` } as React.CSSProperties}>
      <span>{label}</span>
      <em>{says}</em>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={says}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

const words: Record<Amount, { label: string; words: readonly string[] }> = {
  tint: { label: "Tint of the greys", words: ["None", "A hint", "Tinted", "Coloured"] },
  day: { label: "Light page", words: ["Coloured paper", "Pale", "Off-white", "White"] },
  night: { label: "Dark page", words: ["Dim", "Dark", "Near black", "Black"] },
  contrast: { label: "Contrast", words: ["Gentle", "Clear", "Strong", "Stark"] },
  lift: { label: "Strength", words: ["Barely", "Low", "Raised", "High"] },
  glass: { label: "Glass", words: ["None", "Misted", "Frosted", "Clear"] },
  radius: { label: "Radius", words: ["Square", "Crisp", "Soft", "Round", "Pill"] },
  scale: { label: "Size of headings", words: ["Tool", "Page", "Magazine", "Poster"] },
  density: { label: "Room", words: ["Dense", "Snug", "Regular", "Generous"] },
  motion: { label: "Motion", words: ["Instant", "Calm", "Lively", "Springy"] },
};

function word(value: number, list: readonly string[]) {
  // The first and the last word belong to the ends, the rest is shared evenly.
  if (value <= 0.02) return list[0] as string;
  if (value >= 0.98) return list.at(-1) as string;
  const middle = list.slice(1, -1);
  return middle[Math.min(middle.length - 1, Math.floor(value * middle.length))] as string;
}

function AmountDial({ setting, recipe, set }: ControlProps & { setting: Amount }) {
  const value = recipe[setting] ?? amounts[setting];
  const { label, words: list } = words[setting];
  const percent = Math.round(value * 100);
  return (
    <Dial
      label={label}
      value={percent}
      says={`${word(value, list)} ${percent}`}
      onChange={(next) => set({ [setting]: next / 100 })}
    />
  );
}

/* ---- Colours ---- */

const colours = {
  signal: { label: "Signal", note: "What is current or live" },
  primary: { label: "Main action", note: "As dark or light as text" },
  grip: { label: "What you drag", note: "As the lights" },
  base: { label: "Greys lean to", note: "The main action, or the signal" },
} as const;

/** The same colour at another place on the wheel, as strong as a screen can show it there. */
function turned(color: Color, hue: number) {
  return toHex(toGamut({ ...color, c: Math.max(color.c, 0.12), h: hue }));
}

function ColorControl({ setting, recipe, set }: ControlProps & { setting: keyof typeof colours }) {
  const { label, note } = colours[setting];
  const own = recipe[setting];
  const value = own ?? (setting === "base" ? (recipe.primary ?? recipe.signal) : recipe.signal);
  const color = parseColor(value) ?? { l: 0.6, c: 0.15, h: 60, a: 1 };
  const [draft, setDraft] = React.useState<string>();
  // Dragging the hue keeps the strength it started with, also through hues that can't have it.
  const held = React.useRef<Color>(undefined);
  const wheel = React.useMemo(
    () =>
      Array.from({ length: 13 }, (_, index) =>
        toHex(toGamut({ l: Math.max(0.5, color.l), c: 0.16, h: index * 30, a: 1 })),
      ).join(),
    [color.l],
  );

  return (
    <div className="enqop-colour">
      <label className="enqop-swatch" style={{ background: value }} data-empty={own ? undefined : ""}>
        <input
          type="color"
          aria-label={`${label}: pick a colour`}
          value={toHex(color)}
          onChange={(event) => set({ [setting]: event.target.value })}
        />
      </label>
      <span>{label}</span>
      {own || setting === "signal" ? (
        <input
          className="enqop-hex"
          aria-label={`${label} as hex or oklch()`}
          aria-invalid={draft !== undefined && !parseColor(draft)}
          spellCheck={false}
          value={draft ?? value}
          onFocus={(event) => {
            setDraft(value);
            event.target.select();
          }}
          onBlur={() => setDraft(undefined)}
          onChange={(event) => {
            setDraft(event.target.value);
            const next = parseColor(event.target.value);
            if (next) set({ [setting]: toHex(next) });
          }}
        />
      ) : (
        <button
          type="button"
          className="enqop-hex"
          onClick={() => set({ [setting]: turned(color, color.h) })}
        >
          {note}
        </button>
      )}
      {own && setting !== "signal" ? (
        <button
          type="button"
          className="enqop-clear"
          aria-label={`${label}: ${note.toLowerCase()}`}
          onClick={() => set({ [setting]: undefined })}
        >
          <X />
        </button>
      ) : null}
      {(own || setting === "signal") && (
        <input
          type="range"
          className="enqop-hue"
          aria-label={`${label}: hue`}
          min={0}
          max={360}
          value={Math.round(color.h)}
          style={{ backgroundImage: `linear-gradient(90deg, ${wheel})` }}
          onPointerDown={() => {
            held.current = color;
          }}
          onPointerUp={() => {
            held.current = undefined;
          }}
          onChange={(event) => set({ [setting]: turned(held.current ?? color, Number(event.target.value)) })}
        />
      )}
    </div>
  );
}

/* ---- Choices that can be seen ---- */

type Choice = keyof typeof choices;

const titles: Record<Choice, string> = {
  depth: "Made of",
  edges: "Edges",
  canvas: "Behind it all",
  header: "Card header",
  corner: "Corners",
  hold: "The current thing",
};

const names: Partial<Record<Choice, Record<string, string>>> = {
  depth: { flat: "Lines", lit: "Light", soft: "Air", hard: "Blocks" },
  edges: { line: "Fine", ink: "Ink", none: "None" },
  canvas: { plain: "Plain", light: "Light", grid: "Grid", dots: "Dots" },
  header: { plain: "Plain", filled: "Filled" },
  corner: { round: "Round", squircle: "Smooth", bevel: "Cut", scoop: "Scoop", tab: "Tab" },
  hold: { quiet: "Lights", loud: "Colour", solid: "Ink" },
};

function Tiles({ setting, recipe, set }: ControlProps & { setting: Choice }) {
  const group = React.useId();
  const full = complete({ ...recipe, name: "x" }) as CompleteRecipe;
  return (
    <fieldset className="enqop-tiles">
      <legend>{titles[setting]}</legend>
      {choices[setting].map((value) => (
        <label key={value}>
          <input
            type="radio"
            name={group}
            checked={full[setting] === value}
            onChange={() => set({ [setting]: value })}
          />
          <i
            data-draw={`${setting}-${value}`}
            style={{ "--signal-now": recipe.signal } as React.CSSProperties}
          />
          <span>{names[setting]?.[value] ?? value}</span>
        </label>
      ))}
    </fieldset>
  );
}

/* ---- Typefaces ---- */

const roles = { display: "Headings", body: "Text", code: "Code" } as const;

function Faces({ setting, recipe, set }: ControlProps & { setting: keyof typeof roles }) {
  const group = React.useId();
  const full = complete({ ...recipe, name: "x" });
  const value = full[setting];
  const own = !(value in typefaces);
  const [draft, setDraft] = React.useState<string>();
  const options = Object.entries(typefaces).filter(([name]) => setting !== "code" || /mono$/.test(name));
  return (
    <fieldset className="enqop-faces">
      <legend>{roles[setting]}</legend>
      {options.map(([name, { label, stack, weight, width }]) => (
        <label key={name} title={label}>
          <input
            type="radio"
            name={group}
            checked={value === name}
            onChange={() =>
              // What suits one typeface rarely suits the next.
              set(
                setting === "display"
                  ? { display: name, weight: undefined, width: undefined }
                  : { [setting]: name },
              )
            }
          />
          <b
            style={{
              fontFamily: stack,
              fontWeight: setting === "display" ? weight : 450,
              fontStretch: setting === "display" ? `${width}%` : undefined,
            }}
          >
            Ag
          </b>
          <span className="enqop-hidden">{label}</span>
        </label>
      ))}
      <p>
        <span>{own ? "Your own" : typeface(value).label}</span>
        <input
          aria-label={`${roles[setting]}: another font-family`}
          placeholder="or a font of yours"
          spellCheck={false}
          value={draft ?? (own ? value : "")}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
          onBlur={() => {
            if (draft?.trim()) set({ [setting]: draft.trim() });
            setDraft(undefined);
          }}
        />
      </p>
    </fieldset>
  );
}

function FaceDial({ setting, recipe, set }: ControlProps & { setting: "weight" | "width" }) {
  const face = typeface(complete({ ...recipe, name: "x" }).display);
  const [min, max] = setting === "weight" ? face.weights : face.widths;
  // Not every typeface comes in more than one width.
  if (min === max) return null;
  const value = Math.min(max, Math.max(min, recipe[setting] ?? face[setting]));
  return (
    <Dial
      label={setting === "weight" ? "Weight of headings" : "Width of headings"}
      value={value}
      min={min}
      max={max}
      step={setting === "weight" ? 10 : 1}
      says={setting === "weight" ? String(value) : `${value}%`}
      onChange={(next) => set({ [setting]: next })}
    />
  );
}

/** The control of one setting, wherever it is shown. */
export function Control({ setting, ...props }: ControlProps & { setting: Setting }) {
  if (setting === "signal" || setting === "primary" || setting === "grip" || setting === "base")
    return <ColorControl setting={setting} {...props} />;
  if (setting === "display" || setting === "body" || setting === "code")
    return <Faces setting={setting} {...props} />;
  if (setting === "weight" || setting === "width") return <FaceDial setting={setting} {...props} />;
  if (setting in choices) return <Tiles setting={setting as Choice} {...props} />;
  // Lines have no strength.
  if (setting === "lift" && props.recipe.depth === "flat") return null;
  return <AmountDial setting={setting as Amount} {...props} />;
}
