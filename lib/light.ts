import { move } from "@/lib/move";

/**
 * One light for the page: 100 is full day, 0 is evening. `html.dark` and `localStorage.theme` hold
 * the choice. The poster's dimmer can also stop in between; that level is an inline `--lx` which
 * lasts until the page is left.
 */
export const DAY = 100;
export const EVENING = 0;

let level: number | null = null;
let fade = 0;
/** Where the light is or is on its way to. */
let goal: number | null = null;
/** Counts what the visitor did to the light, so that nobody else undoes it. */
let choices = 0;
let lastSaved: "dark" | "light" | null = null;
const listeners = new Set<() => void>();

export function getLight(): number {
  return (level ??= document.documentElement.classList.contains("dark") ? EVENING : DAY);
}

export const getGoal = () => goal ?? getLight();
export const getChoices = () => choices;

export function isDark(): boolean {
  return getLight() < 50;
}

export function subscribeToLight(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The dimmer jumps over the middle greys, where neither ink nor cream can be read. */
function mix(x: number) {
  const reach = 0.64;
  return x < 0.5 ? 0.5 * Math.pow(2 * x, 1.7) * reach : 1 - 0.5 * Math.pow(2 - 2 * x, 1.7) * reach;
}

function paint(value: number) {
  const root = document.documentElement;
  root.classList.toggle("dark", value < 50);
  if (value <= EVENING || value >= DAY) {
    root.style.removeProperty("--lx");
    root.style.removeProperty("--mid");
    return;
  }
  const lx = mix(value / 100);
  root.style.setProperty("--lx", lx.toFixed(4));
  root.style.setProperty("--mid", (1 - Math.abs(2 * lx - 1)).toFixed(4));
}

function saveTheme(value: number, force = false) {
  const theme = value < 50 ? "dark" : "light";
  if (!force && theme === lastSaved) return;
  lastSaved = theme;
  try {
    localStorage.theme = theme;
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
}

function want(value: number, save: boolean, notify = true, forceSave = true) {
  level = value;
  if (save) saveTheme(value, forceSave);
  if (notify) listeners.forEach((listener) => listener());
}

/** The dimmer under the finger. */
export function setLight(value: number) {
  goal = value;
  choices++;
  cancelAnimationFrame(fade);
  want(value, true, true, false);
  paint(value);
}

/** The dimmer's Down and Up, and a cue from the light desk, which does not change the saved choice. */
export function fadeLight(to: number, { save = true, ms = 1100 } = {}) {
  goal = to;
  if (save) choices++;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cancelAnimationFrame(fade);
    want(to, save);
    paint(to);
    return;
  }
  cancelAnimationFrame(fade);
  const from = getLight();
  let lastNotified = Math.round(from);
  let lastDark = from < 50;
  const begin = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, Math.max(0, (now - begin) / ms));
    const value = k === 1 ? to : from + (to - from) * (1 - Math.pow(1 - k, 3));
    const rounded = Math.round(value);
    const nowDark = value < 50;
    const shouldNotify = k === 1 || rounded !== lastNotified || nowDark !== lastDark;
    if (shouldNotify) {
      lastNotified = rounded;
      lastDark = nowDark;
    }
    want(value, save, shouldNotify, k === 1);
    paint(value);
    if (k < 1) fade = requestAnimationFrame(step);
  };
  fade = requestAnimationFrame(step);
}

/** The switch: a round wipe that opens from the point that was pressed. */
export function switchLight(x: number, y: number) {
  cancelAnimationFrame(fade);
  const next = getLight() < 50 ? DAY : EVENING;
  goal = next;
  choices++;
  want(next, true);
  move(
    "light",
    () => paint(getLight()),
    () => {
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    },
  );
}

/** Without a saved choice, follow a change of the system setting at once. */
export function followSystemLight() {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const follow = (event: MediaQueryListEvent) => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      /* storage blocked: follow the system */
    }
    if (saved) return;
    cancelAnimationFrame(fade);
    const value = event.matches ? EVENING : DAY;
    goal = value;
    want(value, false);
    paint(value);
  };
  system.addEventListener("change", follow);
  return () => system.removeEventListener("change", follow);
}
