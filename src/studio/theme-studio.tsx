"use client";

import {
  Blend,
  Crosshair,
  Dices,
  ImageUp,
  Lock,
  LockOpen,
  Minus,
  Redo2,
  RotateCcw,
  Undo2,
  X,
} from "lucide-react";
import * as React from "react";
import { Button } from "../components/button.js";
import { IconButton } from "../components/icon-button.js";
import { ColorModeButton, Theme } from "../components/theme.js";
import { ToggleGroup } from "../components/toggle-group.js";
import { invent, type Recipe } from "../theme/index.js";
import { Control } from "./controls.js";
import { loadAllFaces } from "./faces.js";
import { type Picked, pickedFrom } from "./pick.js";
import { colorsOfPicture, pictureIn } from "./picture.js";
import { type SectionId, sections } from "./sections.js";
import { OWN, StudioStyle } from "./style.js";
import { TakeHome, useFile } from "./take-home.js";
import { ThemeMap } from "./theme-map.js";
import { useStudio } from "./use-studio.js";

export interface ThemeStudioProps {
  /** The theme to start from. Left out, the one the page wears. */
  start?: Recipe;
  /** Opens the panel right away. Otherwise there is a small button in the corner. */
  defaultOpen?: boolean;
}

const never = () => () => {};

/**
 * Makes a theme on your own running app. Every change shows on the whole page at once, and the
 * result can be saved to a CSS file.
 *
 * ```tsx
 * const ThemeStudio = import.meta.env.DEV && React.lazy(() => import("@enqop/livery/studio"));
 *
 * {ThemeStudio && <React.Suspense><ThemeStudio /></React.Suspense>}
 * ```
 *
 * **Use** once, at the end of the app, during development.
 *
 * **Avoid** it in production: it is a tool for the people who make the app.
 */
export function ThemeStudio(props: ThemeStudioProps) {
  // It reads the page, so there is nothing to render before there is one.
  const here = React.useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  return here ? <Panel {...props} /> : null;
}

type View = SectionId | "take" | "picked";

// react-doctor-disable-next-line react-doctor/no-high-complexity-react-function -- the frame of the studio; each part of it is its own component
function Panel({ start, defaultOpen = false }: ThemeStudioProps) {
  const studio = useStudio(start);
  const { recipe, set } = studio;
  const [open, setOpen] = React.useState(defaultOpen);
  const [view, setView] = React.useState<View>("colour");
  const [note, setNote] = React.useState("");
  const [dropping, setDropping] = React.useState(false);
  const file = useFile(recipe);
  const picker = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) loadAllFaces();
  }, [open]);

  const aim = useAim(() => setView("picked"));
  const picked = aim.chosen;

  const takeColours = async (picture: File | undefined) => {
    if (!picture) return;
    const found = await colorsOfPicture(picture).catch(() => undefined);
    if (!found?.signal) {
      setNote(found ? "There is no colour in that picture." : "That picture can't be read.");
      return;
    }
    studio.go({ ...recipe, primary: undefined, ...found });
    setView("colour");
    setNote(
      studio.kept.has("colour") ? "Colour is kept, so nothing changed." : "Colours taken from the picture.",
    );
  };

  React.useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => setNote(""), 5000);
    return () => clearTimeout(timer);
  }, [note]);

  if (!open) {
    return (
      <Theme name={OWN} mode="dark" className={OWN}>
        <StudioStyle />
        <button
          type="button"
          className="enqop-open"
          style={{ "--at": recipe.signal, "--at-page": recipe.base ?? recipe.signal } as React.CSSProperties}
          onClick={() => setOpen(true)}
        >
          <i /> Theme
        </button>
      </Theme>
    );
  }

  const section = sections.find(({ id }) => id === view);
  const settings = view === "picked" ? (picked?.now.settings ?? []) : (section?.keys ?? []);
  const kept = section && studio.kept.has(section.id);

  return (
    <Theme name={OWN} mode="dark" className={OWN}>
      <StudioStyle />
      {aim.box && (
        <div
          className="enqop-aim"
          data-low={aim.box.top < 32 ? "" : undefined}
          data-page={aim.box.name === "Page" ? "" : undefined}
          style={{ left: aim.box.left, top: aim.box.top, width: aim.box.width, height: aim.box.height }}
        >
          <span>{aim.box.name}</span>
        </div>
      )}
      <section
        aria-label="Theme studio"
        className="enqop-panel"
        data-drop={dropping ? "" : undefined}
        onDragOver={(event) => {
          event.preventDefault();
          setDropping(true);
        }}
        onDragLeave={() => setDropping(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDropping(false);
          takeColours(pictureIn(event.dataTransfer));
        }}
        onPaste={(event) => takeColours(pictureIn(event.clipboardData))}
        onKeyDown={(event) => {
          if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "z") return;
          // While someone types, the field has its own undo.
          if (event.target instanceof HTMLInputElement && event.target.type === "text") return;
          event.preventDefault();
          (event.shiftKey ? studio.redo : studio.undo)?.();
        }}
      >
        <div className="enqop-bar">
          <input
            className="enqop-name"
            aria-label="Name of the theme"
            spellCheck={false}
            disabled={file.name !== undefined}
            value={recipe.name}
            onChange={(event) =>
              studio.rename(
                event.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9-]+/g, "-")
                  .replace(/^[^a-z]+/, ""),
              )
            }
          />
          <IconButton size="sm" label="Undo" icon={<Undo2 />} disabled={!studio.undo} onClick={studio.undo} />
          <IconButton size="sm" label="Redo" icon={<Redo2 />} disabled={!studio.redo} onClick={studio.redo} />
          <IconButton
            size="sm"
            label="Hold to compare"
            icon={<Blend />}
            disabled={!studio.changed}
            onPointerDown={() => studio.setComparing(true)}
            onPointerUp={() => studio.setComparing(false)}
            onPointerLeave={() => studio.setComparing(false)}
            onKeyDown={(event) => (event.key === " " || event.key === "Enter") && studio.setComparing(true)}
            onKeyUp={() => studio.setComparing(false)}
            onBlur={() => studio.setComparing(false)}
          />
          <ColorModeButton size="sm" />
          <IconButton size="sm" label="Close the studio" icon={<Minus />} onClick={() => setOpen(false)} />
        </div>

        <ThemeMap point={studio.point} onPointChange={studio.move} />

        <div className="enqop-starts">
          <Button size="sm" variant="outline" onClick={() => studio.go(invent())}>
            <Dices /> Surprise me
          </Button>
          <Button size="sm" variant="outline" onClick={() => picker.current?.click()}>
            <ImageUp /> From a picture
          </Button>
          <input
            ref={picker}
            type="file"
            accept="image/*"
            hidden
            aria-label="A logo, a photo or a screenshot"
            onChange={(event) => {
              takeColours(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </div>

        <ToggleGroup
          size="sm"
          label="What to change"
          className="enqop-tabs"
          value={section ? section.id : ""}
          onValueChange={(next) => {
            aim.clear();
            setView(next as SectionId);
          }}
          items={sections.map(({ id, label }) => ({
            value: id,
            label,
            icon: studio.kept.has(id) ? <Lock aria-label="kept" /> : undefined,
          }))}
        />

        <div className="enqop-settings">
          {view === "picked" && picked && (
            <div className="enqop-chain">
              {picked.all.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item === picked.now}
                  onClick={() => aim.choose(item)}
                >
                  {item.name}
                </button>
              ))}
              <IconButton
                size="sm"
                label="Show everything"
                icon={<X />}
                onClick={() => {
                  aim.clear();
                  setView("colour");
                }}
              />
            </div>
          )}
          {view === "take" && <TakeHome recipe={recipe} file={file} />}
          {settings.map((setting) => (
            <Control key={setting} setting={setting} recipe={recipe} set={set} />
          ))}
          {section && (
            <Button
              size="sm"
              variant="ghost"
              className="mt-1 self-start text-muted-foreground"
              aria-pressed={kept}
              onClick={() => studio.toggleKept(section.id)}
            >
              {kept ? <Lock /> : <LockOpen />}
              {kept ? `${section.label} stays as it is` : `Keep ${section.label.toLowerCase()} while I mix`}
            </Button>
          )}
        </div>

        <div className="enqop-foot">
          <p role="status">
            {file.name && !note && <i className="enqop-live" />}
            {note ||
              (file.failed
                ? `Can't write to ${file.name}.`
                : file.name
                  ? `Saving to ${file.name}`
                  : "Always readable")}
          </p>
          <IconButton
            size="sm"
            label={aim.on ? "Stop pointing" : "Point at anything on the page"}
            icon={<Crosshair />}
            aria-pressed={aim.on}
            variant={aim.on ? "signal" : "ghost"}
            onClick={aim.toggle}
          />
          {studio.changed && (
            <IconButton
              size="sm"
              label="Back to where I started"
              icon={<RotateCcw />}
              onClick={() => studio.go(studio.start)}
            />
          )}
          <Button size="sm" onClick={() => setView(view === "take" ? "colour" : "take")}>
            {view === "take" ? "Done" : "Take it home"}
          </Button>
        </div>
      </section>
    </Theme>
  );
}

/* ---- Pointing at the page ---- */

interface Box {
  name: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

function measure({ element, name }: Picked): Box {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { name, left, top, width, height };
}

/** While it is on, the page doesn't answer to clicks: they choose what to change. */
function useAim(onChoose: () => void) {
  const [on, setOn] = React.useState(false);
  const [box, setBox] = React.useState<Box>();
  const [chosen, setChosen] = React.useState<{ all: Picked[]; now: Picked }>();
  const done = React.useRef(onChoose);
  React.useEffect(() => {
    done.current = onChoose;
  });

  React.useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.classList.add("enqop-aiming");
    const mine = (event: Event) =>
      event.composedPath().some((part) => part instanceof Element && part.classList.contains(OWN));
    let last: EventTarget | null = null;
    const move = (event: PointerEvent) => {
      if (mine(event) || event.target === last) return;
      last = event.target;
      const [first] = event.target instanceof Element ? pickedFrom(event.target) : [];
      setBox(first && measure(first));
    };
    const stop = (event: Event) => {
      if (mine(event)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.type !== "click" || !(event.target instanceof Element)) return;
      const all = pickedFrom(event.target);
      const [now] = all;
      if (!now) return;
      setChosen({ all, now });
      setBox(measure(now));
      setOn(false);
      done.current();
    };
    const leave = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOn(false);
      setBox(undefined);
    };
    const blocked = ["pointerdown", "mousedown", "pointerup", "mouseup", "click"] as const;
    document.addEventListener("pointermove", move, true);
    document.addEventListener("keydown", leave, true);
    for (const type of blocked) document.addEventListener(type, stop, true);
    return () => {
      root.classList.remove("enqop-aiming");
      document.removeEventListener("pointermove", move, true);
      document.removeEventListener("keydown", leave, true);
      for (const type of blocked) document.removeEventListener(type, stop, true);
    };
  }, [on]);

  // The frame shows what was chosen, then steps back so that the change itself can be seen.
  React.useEffect(() => {
    if (on || !box) return;
    const timer = setTimeout(() => setBox(undefined), 1100);
    return () => clearTimeout(timer);
  }, [on, box]);

  return {
    on,
    box,
    chosen,
    toggle: () => {
      setOn(!on);
      setBox(undefined);
    },
    choose: (now: Picked) => {
      setChosen((old) => old && { ...old, now });
      setBox(measure(now));
    },
    clear: () => {
      setChosen(undefined);
      setBox(undefined);
    },
  };
}
