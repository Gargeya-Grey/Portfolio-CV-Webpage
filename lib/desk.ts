import type { Cue } from "@/lib/cues";
import { fadeLight, getChoices, getGoal } from "@/lib/light";

/** The light desk: a visitor's line goes in, a cue comes out, and the lights and the CV follow it. */
type Desk = { listening: boolean; words: string; cue: Cue | null };

const QUIET: Desk = { listening: false, words: "", cue: null };
/** The dip is always seen, also when the answer is there at once. */
const DIP_MS = 220;
const FADE_MS = 620;
/** The server gives up after 1.2 seconds; this is for a slow network. */
const PATIENCE_MS = 1_700;

let desk = QUIET;
let latest = 0;
/** The house lights before the first cue, to give them back. */
let before: number | null = null;
let choicesBefore = 0;
const listeners = new Set<() => void>();

export const getDesk = () => desk;
export const getQuietDesk = () => QUIET;
export function subscribeToDesk(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function set(next: Desk) {
  desk = next;
  document.documentElement.toggleAttribute("data-listening", next.listening);
  listeners.forEach((listener) => listener());
}

const loadCues = () => import("@/lib/cues");
/** Fetch the replies when somebody reaches for the field, so the first screen does not carry them. */
export const warmDesk = () => void loadCues().catch(() => {});

async function ask(words: string): Promise<unknown> {
  try {
    const response = await fetch("/api/cue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ words }),
      signal: AbortSignal.timeout(PATIENCE_MS),
    });
    return response.ok ? (await response.json())?.cue : null;
  } catch {
    return null;
  }
}

export async function call(line: string) {
  const words = line.replace(/\s+/g, " ").trim();
  if (!words) return;
  const mine = ++latest;
  set({ ...desk, listening: true });
  try {
    const dip = new Promise((done) => setTimeout(done, DIP_MS));
    const { cueOf, hear, isCue } = await loadCues();
    const heard = hear(words);
    // Somebody in danger gets the answer at once, and the line stays here.
    const picked = heard === "crisis" ? heard : await ask(words);
    await dip;
    if (mine !== latest) return; // a newer line was sent
    const cue = cueOf(isCue(picked) ? picked : heard);
    if (before === null) {
      before = getGoal();
      choicesBefore = getChoices();
    }
    set({ listening: false, words, cue });
    fadeLight(cue.light, { save: false, ms: FADE_MS });
  } catch {
    if (mine === latest) set({ ...desk, listening: false }); // the replies did not load
  }
}

export function clearDesk() {
  latest++;
  set(QUIET);
  // Not when the visitor has moved the lights since: then that is the choice.
  if (before !== null && getChoices() === choicesBefore) fadeLight(before, { save: false, ms: FADE_MS });
  before = null;
}
