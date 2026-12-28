import { move } from "@/lib/move";

/**
 * Which CV the reader sees. `html[data-view]` is the state and the stylesheet shows one view of the
 * HTML that is already there. Without JavaScript the attribute is missing and the full CV is shown.
 */
export const VIEWS = ["poster", "ten", "one", "five"] as const;
export type View = (typeof VIEWS)[number];

const HASH: Record<View, string> = {
  poster: "",
  ten: "#ten-seconds",
  one: "#one-minute",
  five: "#five-minutes",
};
/** Places inside the five minutes. Links from before the redesign use them. */
const PLACE = "^#(ventures|education|lab|contact|experience-[a-z]+)$";

/** The first thing in the body, before the first paint, so the page never shows the wrong view. */
export const viewInitScript = `(function(){var h=location.hash,m=${JSON.stringify(
  Object.fromEntries(VIEWS.filter((v) => HASH[v]).map((v) => [HASH[v], v])),
)};document.documentElement.dataset.view=m[h]||(new RegExp(${JSON.stringify(PLACE)}).test(h)?"five":"poster")})()`;

/** null: the hash says nothing about the view (the skip link, for example). */
function viewOf(hash: string): View | null {
  if (hash === "" || hash === "#" || hash === "#bio") return "poster";
  if (new RegExp(PLACE).test(hash)) return "five";
  return VIEWS.find((view) => HASH[view] === hash) ?? null;
}

// The view that was asked for last. The page follows it, a moment later while something still moves.
let wanted: View | null = null;
const listeners = new Set<() => void>();

export function getView(): View {
  return (wanted ??= (document.documentElement.dataset.view as View | undefined) ?? "poster");
}

export function subscribeToView(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const visible = (element: Element) => element.getClientRects().length > 0;

/** Put the keyboard and the screen reader at a place, or at the heading of the open view. */
export function focusHeading(place?: HTMLElement | null) {
  const next = place ?? [...document.querySelectorAll<HTMLElement>("[data-heading]")].find(visible);
  if (!next) return false;
  next.tabIndex = -1;
  next.focus({ preventScroll: !!place });
  return true;
}

function show(view: View, place?: string) {
  const from = getView();
  if (view === from) return;
  wanted = view;
  listeners.forEach((listener) => listener());

  move(view === "poster" || from === "poster" ? "poster" : "dial", () => {
    if (wanted !== view) return; // a later press has already asked for another view
    document.documentElement.dataset.view = view;
    const target = place ? document.getElementById(place) : null;
    if (target && view === "five") target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });

    // Keep the keyboard and the screen reader in the page when the pressed control is gone.
    // After a `#` link the browser itself has already put the focus on the body.
    const focused = document.activeElement;
    if (!focused || focused === document.body || !visible(focused)) focusHeading(target);
  });
}

/** Show a view and put it in the address bar. Leaving the poster adds a step, so Back returns to it. */
export function go(view: View) {
  const from = getView();
  if (view === from) return;
  const url = location.pathname + location.search + HASH[view];
  // The browser's own functions: Next's versions add router state to these entries, and its router
  // reloads the page when Back reaches an entry whose state it does not recognise. It leaves null alone.
  const step = from === "poster" || view === "poster" ? "pushState" : "replaceState";
  History.prototype[step].call(window.history, null, "", url);
  show(view);
}

/**
 * That script runs only when the document loads. Coming from the 404 page inside the app, or
 * after React has rebuilt the document, no view is set yet.
 */
export function ensureView() {
  if (document.documentElement.dataset.view) return;
  wanted = viewOf(location.hash) ?? "poster";
  document.documentElement.dataset.view = wanted;
  const place = wanted === "five" ? document.getElementById(location.hash.slice(1)) : null;
  if (place) place.scrollIntoView({ behavior: "instant", block: "start" });
  else window.scrollTo({ top: 0, behavior: "instant" });
  listeners.forEach((listener) => listener());
}

/** Follow Back, Forward and every plain `#` link on the page. */
export function followAddress() {
  const follow = () => {
    const view = viewOf(location.hash);
    if (view) show(view, location.hash.slice(1));
  };
  window.addEventListener("popstate", follow);
  window.addEventListener("hashchange", follow);
  return () => {
    window.removeEventListener("popstate", follow);
    window.removeEventListener("hashchange", follow);
  };
}
