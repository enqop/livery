import { contract } from "../theme/index.js";
import { type Setting, settingsOf } from "./sections.js";

const known = new Set([
  ...Object.values(contract)
    .flat()
    .map(({ name }) => name),
  "size-title",
  "size-heading",
  "size-subheading",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
]);

/** A state the element isn't in, or a part of it that can't be pointed at. */
const states = /:(hover|focus|active|disabled|focus-visible|focus-within)\b/;

function collect(rules: CSSRuleList, element: Element, inside: boolean, found: Set<string>) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule) {
      const { selectorText } = rule;
      let hit = false;
      if (selectorText.includes("&")) {
        // Nested in a rule that may have matched: `&::before`, `&:where(…)`.
        hit = inside && !states.test(selectorText) && !/\S\s+&|&\s+\S/.test(selectorText);
      } else if (!/^(\*|:root|html|body|:host)/.test(selectorText)) {
        try {
          const plain = selectorText.replace(/::[\w-]+(\([^)]*\))?/g, "").trim();
          hit = plain !== "" && element.matches(plain);
        } catch {
          hit = false;
        }
      }
      if (hit) {
        for (const [, name = ""] of rule.style.cssText.matchAll(/var\(--([\w-]+)/g)) {
          if (known.has(name)) found.add(name);
        }
      }
      if (rule.cssRules.length) collect(rule.cssRules, element, hit, found);
    } else if (rule instanceof CSSMediaRule) {
      if (matchMedia(rule.conditionText).matches) collect(rule.cssRules, element, inside, found);
    } else if ("cssRules" in rule) {
      collect((rule as CSSGroupingRule).cssRules, element, inside, found);
    }
  }
}

/** The tokens that style an element, read from the page's own CSS. */
export function tokensOf(element: Element): Set<string> {
  const found = new Set<string>();
  for (const sheet of document.styleSheets) {
    try {
      collect(sheet.cssRules, element, false, found);
    } catch {
      // Styles from another site can't be read, and they aren't ours.
    }
  }
  for (const [, name = ""] of (element.getAttribute("style") ?? "").matchAll(/var\(--([\w-]+)/g)) {
    if (known.has(name)) found.add(name);
  }
  return found;
}

const names: [selector: string, name: string][] = [
  ["[role=tab]", "Tab"],
  ["[role=switch]", "Switch"],
  ["[role=checkbox]", "Checkbox"],
  ["[role=radio]", "Choice"],
  ["[role=meter], [role=progressbar]", "Meter"],
  ["[role=dialog], [role=alertdialog]", "Dialog"],
  ["[role=menu], [role=listbox]", "Menu"],
  ["[aria-current], [data-pressed]", "Current item"],
  ["button, [role=button]", "Button"],
  ["input, textarea, select, [role=combobox]", "Field"],
  ["h1, h2, h3, h4", "Heading"],
  [".card-header", "Card header"],
  [".surface", "Card"],
  ["th, td", "Table cell"],
  ["code, pre", "Code"],
  ["a[href]", "Link"],
  ["header", "Header"],
  ["nav, aside", "Navigation"],
  ["svg", "Icon"],
  ["p, span, dt, dd, label, li", "Text"],
];

/** What a person would call it. */
export function nameOf(element: Element) {
  return names.find(([selector]) => element.matches(selector))?.[1] ?? "Area";
}

export interface Picked {
  element: Element;
  name: string;
  settings: Setting[];
}

/** What can be changed about an element, then about what it lies on, up to the page. */
export function pickedFrom(target: Element): Picked[] {
  const list: Picked[] = [];
  for (
    let element: Element | null = target;
    element && element !== document.body;
    element = element.parentElement
  ) {
    if (list.length === 3) break;
    const name = nameOf(element);
    if (name === "Area" || name === "Icon" || list.some((other) => other.name === name)) continue;
    // Room and text colour alone don't make a thing of it.
    const settings = settingsOf(tokensOf(element));
    if (settings.some((setting) => setting !== "density" && setting !== "contrast")) {
      list.push({ element, name, settings });
    }
  }
  list.push({
    element: document.body,
    name: "Page",
    settings: ["base", "tint", "day", "night", "canvas", "body", "density"],
  });
  return list;
}
