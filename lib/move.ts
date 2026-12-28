/**
 * The page's one view transition. Changing the view and changing the light both animate the whole
 * page, and only one such animation can run, so both go through here: a new one ends the old one
 * and removes its names. An update always runs, also when its animation is skipped.
 */
type Kind = "poster" | "dial" | "light";

let current: ViewTransition | null = null;

const stillMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Name the parts that travel: only visible ones, in one piece, and each name once. */
function nameParts(on: boolean) {
  const taken = new Set<string>();
  document.querySelectorAll<HTMLElement>("[data-vt]").forEach((part) => {
    const name = part.dataset.vt ?? "";
    let ok = false;
    if (on && !taken.has(name)) {
      const boxes = part.getClientRects();
      ok = boxes.length === 1 && boxes[0].bottom > 0 && boxes[0].top < window.innerHeight;
    }
    if (ok) taken.add(name);
    part.style.setProperty("view-transition-name", ok ? name : "");
    part.style.setProperty("view-transition-class", ok ? (part.dataset.vtClass ?? "word") : "");
  });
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
