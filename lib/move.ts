/**
 * The page's one view transition. Changing the view and changing the light both animate the whole
 * page, and only one such animation can run, so both go through here: a new one ends the old one
 * and removes its names. An update always runs, also when its animation is skipped.
 */
type Kind = "poster" | "dial" | "light";

let current: ViewTransition | null = null;
let activeNamed: HTMLElement[] = [];

const stillMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Name the parts that travel: only visible ones, in one piece, and each name once.
 *  Reads all geometry first, then writes styles in one batch to avoid forced synchronous layouts. */
function nameParts(on: boolean) {
  if (!on) {
    for (const part of activeNamed) {
      part.style.removeProperty("view-transition-name");
      part.style.removeProperty("view-transition-class");
    }
    activeNamed = [];
    return;
  }

  const vh = window.innerHeight;
  const taken = new Set<string>();
  const next: [HTMLElement, string, string][] = [];
  const parts = document.querySelectorAll<HTMLElement>("[data-vt]");

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const name = part.dataset.vt ?? "";
    if (!name || taken.has(name)) continue;
    const boxes = part.getClientRects();
    if (boxes.length === 1 && boxes[0].bottom > 0 && boxes[0].top < vh) {
      taken.add(name);
      next.push([part, name, part.dataset.vtClass ?? "word"]);
    }
  }

  for (const [part, name, vtClass] of next) {
    part.style.setProperty("view-transition-name", name);
    part.style.setProperty("view-transition-class", vtClass);
    activeNamed.push(part);
  }
}

export function move(kind: Kind, update: () => void, onReady?: () => void) {
  const root = document.documentElement;
  current?.skipTransition();
  nameParts(false);

  if (typeof document.startViewTransition !== "function" || stillMotion()) {
    current = null;
    delete root.dataset.move;
    update();
    return;
  }

  root.dataset.move = kind;
  if (kind !== "light") nameParts(true);
  const mine = document.startViewTransition(() => {
    const latest = current === mine;
    if (latest) nameParts(false);
    update();
    if (latest && kind !== "light") nameParts(true);
  });
  current = mine;
  mine.ready
    .then(() => {
      if (current === mine) onReady?.();
    })
    .catch(() => {
      /* skipped by the next press */
    });
  mine.finished
    .catch(() => {})
    .finally(() => {
      if (current !== mine) return;
      current = null;
      nameParts(false);
      delete root.dataset.move;
    });
}
