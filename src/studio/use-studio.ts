import * as React from "react";
import {
  blend,
  createTheme,
  fromCode,
  nameFor,
  places,
  type Recipe,
  recipes,
  type ShippedTheme,
  toCode,
} from "../theme/index.js";
import { loadFacesOf } from "./faces.js";
import { keep, type SectionId } from "./sections.js";

const KEY = "enqop-studio";
/** What the page is called while it wears a theme that isn't a file yet. */
const WORN = "studio";
const EVENT = "enqop:theme";

export interface Point {
  x: number;
  y: number;
}

interface Step {
  recipe: Recipe;
  /** Where on the map it came from, until something else changes it. */
  point: Point | null;
  /** The name someone typed. Otherwise the theme is named after its colour. */
  name?: string;
}

interface History {
  past: Step[];
  now: Step;
  future: Step[];
  key: string;
  at: number;
}

/** A recipe without its name, to see whether two are the same theme. */
const looks = (recipe: Recipe) => toCode({ ...recipe, name: "x" });

function shipped(recipe: Recipe): ShippedTheme | undefined {
  const code = looks(recipe);
  return (Object.keys(recipes) as ShippedTheme[]).find((name) => looks(recipes[name]) === code);
}

function step(recipe: Recipe): Step {
  const name = shipped(recipe);
  const place = name && places[name];
  return { recipe, point: place ? { x: place[0], y: place[1] } : null };
}

/** A theme that already has a name of its own keeps it, however much it changes. */
const named = (recipe: Recipe): Step => ({
  ...step(recipe),
  name: shipped(recipe) ? undefined : recipe.name,
});

/** The theme the page wears. Every file from `createTheme` says which one it is. */
function readPage(): Recipe {
  const code = getComputedStyle(document.documentElement).getPropertyValue("--recipe");
  try {
    return fromCode(code.trim().replace(/^["']|["']$/g, ""));
  } catch {
    return recipes.enqop;
  }
}

function remembered(from: Recipe): Step | undefined {
  try {
    // A link someone shared: `…#theme=moss.sffb238.r80`.
    const linked = /[#&]theme=([^&]+)/.exec(location.hash)?.[1];
    if (linked) {
      const recipe = fromCode(linked);
      return named(recipe);
    }
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "null");
    // Another theme is on the page now, or the file was saved. Then what is stored is old.
    if (stored?.from !== "*" && stored?.from !== toCode(from)) return undefined;
    const recipe = fromCode(stored.code);
    return { ...step(recipe), name: stored.name };
  } catch {
    return undefined;
  }
}

/** The theme made in the studio of this site, if there is one. */
export function readMade(): Recipe | undefined {
  try {
    return fromCode(JSON.parse(localStorage.getItem(KEY) ?? "null").code);
  } catch {
    return undefined;
  }
}

/** Hands a theme to the studio. It opens with it, and starts from what the page wears. */
export function rememberTheme(recipe: Recipe) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ from: "*", code: toCode(recipe) }));
  } catch {
    // Storage can be blocked. The studio then starts from the page.
  }
}

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

let sheet: HTMLStyleElement | undefined;
let before: string | undefined;
let changedAt = Number.NEGATIVE_INFINITY;
let calm: ReturnType<typeof setTimeout> | undefined;
const STILL = "\n:root:root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; }";

/** `restore: false` when someone else has already given the page another theme. */
function takeOff(restore = true) {
  if (!sheet) return;
  clearTimeout(calm);
  sheet.remove();
  sheet = undefined;
  if (!restore) return;
  if (before === undefined) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = before;
}

/**
 * Puts a theme on the whole page without its file. `null` takes it off again. The page goes by
 * another name meanwhile, so nothing of its own theme shows through.
 */
export function previewTheme(recipe: Recipe | null) {
  if (recipe) putOn(recipe);
  else takeOff();
  window.dispatchEvent(new Event(EVENT));
}

/** Runs `listener` whenever `previewTheme` changed the page. Returns how to stop it. */
export function onPreview(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

function putOn(recipe: Recipe) {
  const root = document.documentElement;
  if (!sheet) {
    sheet = document.createElement("style");
    sheet.id = KEY;
    document.head.append(sheet);
    before = root.dataset.theme;
  }
  loadFacesOf(recipe);
  // While one theme follows the other, nothing on the page has to fade from each to the next.
  const css = createTheme(recipe, { selector: ":root:root", fonts: false });
  const now = performance.now();
  const flowing = now - changedAt < 300;
  changedAt = now;
  clearTimeout(calm);
  sheet.textContent = flowing ? css + STILL : css;
  if (flowing) {
    calm = setTimeout(() => {
      if (sheet) sheet.textContent = css;
    }, 300);
  }
  if (root.dataset.theme !== WORN) root.dataset.theme = WORN;
}

/** Everything the studio knows and can do. */
export function useStudio(given?: Recipe) {
  const [start, setStart] = React.useState(() => given ?? readPage());
  const [history, setHistory] = React.useState<History>(() => ({
    past: [],
    now: remembered(start) ?? named(start),
    future: [],
    key: "",
    at: 0,
  }));
  const [kept, setKept] = React.useState<ReadonlySet<SectionId>>(new Set());
  const [comparing, setComparing] = React.useState(false);
  const { now } = history;
  const [shown, setShown] = React.useState(now.recipe);

  const frame = React.useRef(0);
  const latest = React.useRef(shown);
  const show = React.useCallback((recipe: Recipe) => {
    latest.current = recipe;
    setShown(recipe);
  }, []);

  /** Turns what is shown into `recipe`, through everything in between. */
  const travel = React.useCallback(
    (recipe: Recipe) => {
      cancelAnimationFrame(frame.current);
      const from = latest.current;
      if (still()) return show(recipe);
      const begin = performance.now();
      const turn = (time: number) => {
        const share = Math.min(1, Math.max(0, (time - begin) / 420));
        if (share === 1) return show(recipe);
        const eased = 1 - (1 - share) ** 3;
        show(
          blend("x", [
            { recipe: from, weight: 1 - eased },
            { recipe, weight: eased },
          ]),
        );
        frame.current = requestAnimationFrame(turn);
      };
      frame.current = requestAnimationFrame(turn);
    },
    [show],
  );

  /** Changes with the same `key` in quick succession are one step back. */
  const change = React.useCallback((key: string, next: (now: Step) => Step) => {
    setHistory((old) => {
      const at = Date.now();
      const same = key !== "" && key === old.key && at - old.at < 900;
      return {
        past: same ? old.past : [...old.past, old.now].slice(-80),
        now: next(old.now),
        future: [],
        key,
        at,
      };
    });
  }, []);

  const jump = (direction: "past" | "future") => {
    const target = direction === "past" ? history.past.at(-1) : history.future[0];
    if (!target) return;
    setHistory({
      past: direction === "past" ? history.past.slice(0, -1) : [...history.past, now],
      now: target,
      future: direction === "past" ? [now, ...history.future] : history.future.slice(1),
      key: "",
      at: 0,
    });
    travel(target.recipe);
  };

  /** One setting. Shows at once. */
  const set = React.useCallback(
    (patch: Partial<Recipe>) => {
      cancelAnimationFrame(frame.current);
      change(Object.keys(patch).join(), (old) => {
        const recipe = { ...old.recipe, ...patch };
        show(recipe);
        return { ...old, recipe, point: step(recipe).point };
      });
    },
    [change, show],
  );

  /** Another whole theme, except for what is kept. */
  const go = (recipe: Recipe) => {
    const next = keep(now.recipe, recipe, kept);
    change("", (old) => ({ ...old, ...step(next) }));
    travel(next);
  };

  /** A point on the map. It moves by itself, so every step shows at once. */
  const move = (point: Point, recipe: Recipe) => {
    cancelAnimationFrame(frame.current);
    const next = keep(now.recipe, recipe, kept);
    show(next);
    change("map", (old) => ({ ...old, recipe: next, point }));
  };

  const known = shipped(now.recipe);
  const name = now.name ?? known ?? nameFor(now.recipe.signal);
  const recipe = React.useMemo(() => ({ ...now.recipe, name }), [now.recipe, name]);
  const changed = looks(recipe) !== looks(start) || (now.name !== undefined && now.name !== start.name);

  /* ---- The page ---- */

  const worn = changed && !comparing;
  const [again, setAgain] = React.useState(0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: `again` puts it back on after someone took it off.
  React.useInsertionEffect(() => previewTheme(worn ? shown : null), [shown, worn, again]);
  React.useInsertionEffect(() => () => takeOff(), []);

  // Something else gave the page a theme. Then that is where the studio starts.
  React.useEffect(() => {
    const look = () => {
      const { theme } = document.documentElement.dataset;
      if (given || theme === WORN) return;
      takeOff(false);
      const page = readPage();
      if (toCode(page) === toCode(start)) return setAgain((count) => count + 1);
      cancelAnimationFrame(frame.current);
      setStart(page);
      setHistory({ past: [], now: named(page), future: [], key: "", at: 0 });
      show(page);
    };
    // The page may have been given one between the first render and now.
    look();
    const observer = new MutationObserver(look);
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [start, given, show]);

  React.useEffect(() => {
    try {
      if (changed) {
        localStorage.setItem(
          KEY,
          JSON.stringify({ from: toCode(start), code: toCode(recipe), name: now.name }),
        );
      } else localStorage.removeItem(KEY);
    } catch {
      // Storage can be blocked. The theme then lasts until the page closes.
    }
  }, [changed, start, recipe, now.name]);

  return {
    /** The theme being made, with its name. */
    recipe,
    /** The same while it is on its way from one theme to another. */
    shown,
    start,
    changed,
    point: now.point,
    known,
    named: now.name,
    rename: (next: string) => change("name", (old) => ({ ...old, name: next || undefined })),
    set,
    go,
    move,
    undo: history.past.length > 0 ? () => jump("past") : undefined,
    redo: history.future.length > 0 ? () => jump("future") : undefined,
    kept,
    toggleKept: (id: SectionId) =>
      setKept((old) => {
        const next = new Set(old);
        if (!next.delete(id)) next.add(id);
        return next;
      }),
    comparing,
    setComparing,
  };
}
