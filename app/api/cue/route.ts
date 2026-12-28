import { isCue, WORDS_MAX } from "@/lib/cues";
import { pickCue } from "@/lib/pickCue";

/** One visitor, one window. In memory, so each instance counts for itself: a brake, not a wall. The model is free. */
const MAX = 20;
const WINDOW_MS = 10 * 60 * 1000;
const sends = new Map<string, number[]>();

function isLimited(who: string) {
  const now = Date.now();
  for (const [key, times] of sends) if (now - times[times.length - 1] > WINDOW_MS) sends.delete(key);
  const recent = (sends.get(who) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX) return true;
  sends.set(who, [...recent, now]);
  return false;
}

/** Which cue a visitor's line calls. `cue: null` tells the page to choose by its own rules. The line is never logged. */
export async function POST(request: Request) {
  const words = (await request.json().catch(() => null))?.words;
  if (typeof words !== "string" || !words.trim() || words.length > WORDS_MAX) {
    return Response.json({ error: "One line, please." }, { status: 400 });
  }
  // Cloudflare sets this header itself; a visitor cannot.
  if (isLimited(request.headers.get("cf-connecting-ip") ?? "local")) return Response.json({ cue: null });
  const cue = await pickCue(words);
  return Response.json({ cue: isCue(cue) ? cue : null });
}
