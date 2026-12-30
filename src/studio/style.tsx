import { createTheme, recipes } from "../theme/index.js";

/** The studio keeps its own look, whatever happens to the page around it. */
export const OWN = "enqop-studio";

const own = createTheme(
  {
    ...recipes.enqop,
    name: OWN,
    density: 0.18,
    scale: 0.2,
    glass: 0,
    canvas: "plain",
    night: 0.86,
    lift: 0.7,
  },
  { fonts: false },
);

/**
 * Written here and not with Tailwind, so that nothing of the studio ends up in the CSS an app
 * ships. It works in an app that isn't set up yet, too.
 */
const css = `
.enqop-map {
  position: relative;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  container-type: inline-size;
  & canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  cursor: crosshair;
}
.enqop-map-place {
  position: absolute;
  translate: -50% 0;
  margin-top: 1.125rem;
  padding: 0.125rem 0.375rem;
  border-radius: 0.3125rem;
  background: color-mix(in oklab, var(--background) 78%, transparent);
  color: var(--foreground);
  font: 550 0.6875rem/1.25 var(--font-body);
  text-transform: capitalize;
  transition: background-color var(--duration-fast), color var(--duration-fast);
  &::before {
    content: "";
    position: absolute;
    left: 50%;
    bottom: calc(100% + 0.6875rem);
    width: 0.875rem;
    height: 0.875rem;
    translate: -50% 0;
    border: 1.5px solid var(--foreground);
    border-radius: 50%;
    corner-shape: round;
    background: color-mix(in oklab, var(--background) 55%, transparent);
    transition: scale var(--duration-base) var(--ease-settle);
  }
  /* The point belongs to the name, so both can be pressed. */
  &::after { content: ""; position: absolute; inset: -1.875rem -0.5rem -0.25rem; }
  &[data-above] {
    translate: -50% -100%;
    margin-top: -1.125rem;
    &::before { bottom: auto; top: calc(100% + 0.6875rem); }
    &::after { inset: -0.25rem -0.5rem -1.875rem; }
  }
  &:hover { background: var(--foreground); color: var(--background); }
  &:hover::before { scale: 1.3; }
  &[aria-pressed="true"]::before { visibility: hidden; }
}
.enqop-map-handle {
  position: absolute;
  width: 1.875rem;
  height: 1.875rem;
  translate: -50% -50%;
  pointer-events: none;
  border-radius: 50%;
  corner-shape: round;
  background: var(--at);
  border: 0.1875rem solid var(--background);
  outline: 0.125rem solid var(--foreground);
  box-shadow: 0 0.25rem 1rem oklch(0 0 0 / 0.45);
  transition: opacity var(--duration-base), scale var(--duration-base) var(--ease-settle);
  .enqop-map:active & { scale: 1.12; }
  &[data-away] { opacity: 0.45; }
  &:has(:focus-visible) { outline-width: 0.1875rem; outline-offset: 0.1875rem; }
  & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; pointer-events: none; }
}

.${OWN} {
  position: fixed;
  z-index: 2147483000;
  inset: 0.75rem 0.75rem 0.75rem auto;
  width: 20rem;
  display: flex;
  align-items: flex-start;
  pointer-events: none;
  background: none;
  font-size: var(--ui-text);
  line-height: 1.4;
  text-align: start;
  & > * { pointer-events: auto; }
  & svg { width: 1rem; height: 1rem; }
  & :is(input, button, label, legend) { font: inherit; letter-spacing: 0; }
}
@media (width < 40rem) {
  .${OWN} { inset: auto 0.5rem 0.5rem; width: auto; align-items: flex-end; }
}
/* The page moves over, so that nothing of it is behind the panel. */
@media (width >= 64rem) {
  html:has(.enqop-panel) { padding-inline-end: 20.75rem; }
}
.enqop-open {
  align-self: flex-end;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-inline-start: auto;
  padding: 0.5rem 0.875rem 0.5rem 0.625rem;
  border: 1px solid var(--border);
  border-radius: 62.5rem;
  background: var(--popover);
  box-shadow: var(--depth-overlay);
  font-weight: 550;
  & i { width: 1.125rem; height: 1.125rem; border-radius: 50%; corner-shape: round; background: var(--at); border: 0.1875rem solid var(--at-page); outline: 1.5px solid var(--foreground); }
}
.enqop-panel {
  width: 100%;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 1.75rem;
  background: var(--popover);
  box-shadow: var(--depth-overlay);
  transition: opacity var(--duration-base), translate var(--duration-slow) var(--ease-settle);
  @starting-style { opacity: 0; translate: 0 1rem; }
  &[data-drop] { outline: 2px dashed var(--signal); outline-offset: -0.5rem; }
}
@media (width < 40rem) {
  .enqop-panel { max-height: min(62dvh, 34rem); }
}
.enqop-bar {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  padding: 0.5rem 0.5rem 0.5rem 0.875rem;
  & > :first-child { flex: 1; min-width: 0; }
}
.enqop-name {
  width: 100%;
  padding: 0.25rem 0.375rem;
  margin-inline-start: -0.375rem;
  border-radius: 0.375rem;
  background: none;
  font-weight: 600 !important;
  font-size: 0.9375rem !important;
  text-overflow: ellipsis;
  &:hover { background: var(--accent); }
}
.enqop-panel .enqop-map { flex: none; height: 11.5rem; margin-inline: 0.5rem; border-radius: 1.25rem; background: var(--background); overflow: clip; }
@media (height < 46rem) {
  .enqop-panel .enqop-map { height: 8.5rem; }
}
@media (width < 40rem) {
  .enqop-panel .enqop-map { height: 7.5rem; }
}
.enqop-starts {
  flex: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.375rem;
  padding: 0.5rem 0.5rem 0.625rem;
}
.enqop-tabs.enqop-tabs {
  flex: none;
  display: flex;
  width: auto;
  max-width: none;
  margin-inline: 0.5rem;
  & button { flex: 1 1 auto; gap: 0.25rem; height: 1.625rem; padding-inline: 0.375rem; }
  & svg { width: 0.6875rem; height: 0.6875rem; }
}
.enqop-settings {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--edge) transparent;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding: 0.75rem 0.5rem;
}
.enqop-chain {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.125rem 0.375rem 0.25rem;
  & button { padding: 0.1875rem 0.5rem; border-radius: 0.375rem; color: var(--muted-foreground); }
  & button:hover { color: var(--foreground); }
  & button[aria-pressed="true"] { background: var(--accent); color: var(--foreground); font-weight: 550; }
  & > :last-child { margin-inline-start: auto; }
}

.enqop-dial {
  position: relative;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  height: 2.125rem;
  padding-inline: 0.875rem;
  overflow: clip;
  border-radius: 1.0625rem;
  background:
    linear-gradient(var(--mark), var(--mark)) var(--at) 50% / 2px 50% no-repeat,
    linear-gradient(90deg, color-mix(in oklab, var(--foreground) 13%, transparent) var(--at), transparent var(--at)),
    color-mix(in oklab, var(--foreground) 5.5%, transparent);
  --mark: transparent;
  /* The line would run through the words, so it shows while the row is in use. */
  &:hover, &:has(:focus-visible) { --mark: var(--grip); }
  &:has(:focus-visible) { outline: 2px solid var(--ring); outline-offset: 1px; }
  & em { color: var(--muted-foreground); font-style: normal; }
  & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
  & input::-webkit-slider-thumb { width: 2px; }
  & input::-moz-range-thumb { width: 2px; border: 0; }
}

.enqop-colour {
  flex: none;
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 0.5rem 0.625rem;
  padding: 0.5rem 0.75rem 0.6875rem 0.625rem;
  border-radius: 1.0625rem;
  background: color-mix(in oklab, var(--foreground) 6.5%, transparent);
  &:not(:has(.enqop-hue)) { padding-block: 0.375rem; }
}
.enqop-swatch {
  position: relative;
  width: 1.375rem;
  height: 1.375rem;
  overflow: hidden;
  border-radius: 50%;
  corner-shape: round;
  box-shadow: inset 0 0 0 1px oklch(1 0 0 / 0.22);
  &[data-empty] { opacity: 0.4; }
  &:has(:focus-visible) { outline: 2px solid var(--ring); outline-offset: 2px; }
  & input { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; opacity: 0; cursor: pointer; }
}
.enqop-hex {
  max-width: 11rem;
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
  background: none;
  color: var(--muted-foreground);
  text-align: end;
  font-size: 0.78125rem !important;
  &:is(input) { width: 5.5rem; font-family: var(--font-code) !important; }
  &:hover, &:focus { color: var(--foreground); }
  &[aria-invalid="true"] { color: var(--destructive-text); }
}
.enqop-clear {
  display: grid;
  place-items: center;
  width: 1.375rem;
  height: 1.375rem;
  margin-inline: -0.375rem -0.25rem;
  border-radius: 0.25rem;
  color: var(--muted-foreground);
  &:hover { color: var(--foreground); background: var(--accent); }
  & svg { width: 0.8125rem; height: 0.8125rem; }
}
.enqop-hue {
  grid-column: 1 / -1;
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 0.5rem;
  margin: 0;
  border-radius: 62.5rem;
  cursor: ew-resize;
  &::-webkit-slider-thumb { -webkit-appearance: none; width: 0.875rem; height: 0.875rem; border-radius: 50%; background: var(--foreground); border: 0.1875rem solid var(--popover); box-shadow: 0 0 0 1.5px var(--foreground); }
  &::-moz-range-thumb { width: 0.625rem; height: 0.625rem; border-radius: 50%; background: var(--foreground); border: 0.1875rem solid var(--popover); box-shadow: 0 0 0 1.5px var(--foreground); }
}

.enqop-tiles, .enqop-faces {
  flex: none;
  min-width: 0;
  display: grid;
  gap: 0.25rem;
  padding: 0;
  margin: 0;
  border: 0;
  & legend { padding: 0.25rem 0.375rem; color: var(--muted-foreground); font-size: 0.78125rem; }
  & label {
    position: relative;
    display: grid;
    justify-items: center;
    align-content: center;
    gap: 0.3125rem;
    padding: 0.5rem 0.125rem 0.375rem;
    border-radius: 0.875rem;
    color: var(--muted-foreground);
    font-size: 0.75rem;
    cursor: pointer;
    transition: background-color var(--duration-fast), color var(--duration-fast);
  }
  & label:hover { color: var(--foreground); background: color-mix(in oklab, var(--foreground) 5%, transparent); }
  & label:has(:checked) {
    color: var(--foreground);
    background: color-mix(in oklab, var(--foreground) 11%, transparent);
    box-shadow: inset 0 0 0 1.5px var(--foreground);
  }
  & label:has(:focus-visible) { outline: 2px solid var(--ring); outline-offset: 1px; }
  & label input { position: absolute; inset: 0; opacity: 0; cursor: pointer; margin: 0; width: 100%; height: 100%; }
}
.enqop-tiles { grid-template-columns: repeat(auto-fit, minmax(3.25rem, 1fr)); }
.enqop-tiles i {
  --ink: var(--foreground);
  --face: oklch(0.36 0.003 90);
  box-sizing: border-box;
  width: 2.125rem;
  height: 1.375rem;
  border-radius: 0.375rem;
  background: var(--face);
  &[data-draw="depth-flat"] { background: none; border: 1px solid var(--edge); }
  &[data-draw="depth-lit"] { background: linear-gradient(oklch(0.55 0 0), oklch(0.3 0 0)); box-shadow: inset 0 1px 0 oklch(1 0 0 / 0.5), 0 1px 2px #000; }
  &[data-draw="depth-soft"] { background: oklch(0.45 0 0); box-shadow: 0 0.25rem 0.625rem 0 #000; }
  &[data-draw="depth-hard"] { background: oklch(0.5 0 0); height: 1.1875rem; margin-block-end: 0.1875rem; box-shadow: 0 0.1875rem 0 oklch(0.75 0 0); }
  &[data-draw="edges-line"] { border: 1px solid var(--edge); }
  &[data-draw="edges-ink"] { border: 1.5px solid var(--ink); }
  &[data-draw="canvas-plain"], &[data-draw^="canvas"] { border-radius: 0.25rem; }
  &[data-draw="canvas-light"] { background: radial-gradient(120% 100% at 50% -20%, oklch(0.75 0 0), var(--face)); }
  &[data-draw="canvas-grid"] { background: linear-gradient(var(--edge) 1px, transparent 1px) 0 3px / 6px 6px, linear-gradient(90deg, var(--edge) 1px, transparent 1px) 3px 0 / 6px 6px, var(--face); }
  &[data-draw="canvas-dots"] { background: radial-gradient(circle, oklch(0.75 0 0) 0.75px, transparent 1px) 0 0 / 5px 5px, var(--face); }
  &[data-draw="header-filled"] { background: linear-gradient(var(--ink) 38%, var(--face) 38%); }
  &[data-draw="header-plain"] { background: linear-gradient(transparent 38%, var(--edge) 38%, var(--edge) 42%, transparent 42%), var(--face); }
  &[data-draw^="corner"] { width: 1.75rem; height: 1.5rem; background: oklch(0.5 0 0); border-radius: 0.625rem; }
  &[data-draw="corner-squircle"] { border-radius: 0.875rem; corner-shape: squircle; }
  &[data-draw="corner-bevel"] { border-radius: 0.5rem; corner-shape: bevel; }
  &[data-draw="corner-scoop"] { border-radius: 0.5rem; corner-shape: scoop; }
  &[data-draw="corner-tab"] { border-radius: 0.625rem; corner-shape: square bevel square square; }
  &[data-draw^="hold"] { width: 3rem; border-radius: 0.375rem; }
  &[data-draw="hold-quiet"] { background: linear-gradient(var(--signal-now), var(--signal-now)) left / 2px 50% no-repeat, linear-gradient(var(--signal-now), var(--signal-now)) right / 2px 50% no-repeat, var(--face); }
  &[data-draw="hold-solid"] { background: var(--ink); border-radius: 62.5rem; }
  &[data-draw="hold-loud"] { border-radius: 0; background: var(--signal-now); border-inline: 3px solid var(--ink); }
}

.enqop-faces {
  grid-template-columns: repeat(6, 1fr);
  & label { padding: 0.375rem 0 0.4375rem; }
  & b { font-size: 1.1875rem; line-height: 1.3; color: var(--foreground); }
  & p {
    grid-column: 1 / -1;
    display: flex;
    gap: 0.5rem;
    margin: 0;
    padding: 0.25rem 0.375rem 0.375rem;
    & > span { flex: none; }
    & input { flex: 1; min-width: 0; padding-inline: 0.25rem; border-radius: 0.25rem; background: none; text-align: end; color: var(--muted-foreground); }
    & input::placeholder { color: var(--muted-foreground); }
    & input:focus { color: var(--foreground); }
  }
}
.enqop-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.enqop-foot {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.5rem 0.5rem 0.875rem;
  border-top: 1px solid var(--separator);
  & p { flex: 1; min-width: 0; margin: 0; color: var(--muted-foreground); font-size: 0.78125rem; line-height: 1.35; }
}
.enqop-take {
  flex: none;
  display: grid;
  gap: 0.25rem;
  & > p { margin: 0; padding: 0.25rem 0.375rem 0.5rem; color: var(--muted-foreground); text-wrap: pretty; }
  & > button {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    column-gap: 0.75rem;
    padding: 0.5rem 0.875rem;
    border-radius: 1.0625rem;
    background: color-mix(in oklab, var(--foreground) 6.5%, transparent);
    text-align: start;
    &:hover { background: color-mix(in oklab, var(--foreground) 10%, transparent); }
    & b { font-weight: 550; }
    & small { grid-column: 2; color: var(--muted-foreground); font-size: 0.75rem; }
    & svg { grid-row: 1 / span 2; }
    & svg:last-child { grid-column: 3; color: var(--signal); }
  }
}
.enqop-live { display: inline-block; width: 0.4375rem; height: 0.4375rem; margin-inline-end: 0.4375rem; border-radius: 50%; background: var(--success); }

.enqop-aim {
  position: fixed;
  z-index: 2147482999;
  pointer-events: none;
  border-radius: 0.25rem;
  outline: 2px solid oklch(0.72 0.19 45);
  outline-offset: 2px;
  background: oklch(0.72 0.19 45 / 0.09);
  transition: inset 90ms ease-out, width 90ms ease-out, height 90ms ease-out;
  & span {
    position: absolute;
    left: -2px;
    bottom: calc(100% + 0.375rem);
    padding: 0.125rem 0.4375rem;
    border-radius: 0.25rem;
    background: oklch(0.72 0.19 45);
    color: oklch(0.16 0.03 45);
    font: 600 0.75rem/1.3 ui-sans-serif, system-ui, sans-serif;
    white-space: nowrap;
  }
  &[data-page] { background: none; outline-offset: -4px; }
  &[data-low] span { bottom: auto; top: 0.25rem; left: 0.25rem; }
}
.enqop-aiming, .enqop-aiming * { cursor: crosshair !important; }
@media (forced-colors: active) {
  .enqop-dial, .enqop-tiles label:has(:checked), .enqop-faces label:has(:checked) { border: 1px solid; }
}
`;

/** React puts it in the head once, however many parts ask for it. */
export function StudioStyle() {
  return (
    <style href={OWN} precedence="medium">
      {own + css}
    </style>
  );
}
