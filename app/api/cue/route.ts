import { inDanger, isCue, WORDS_MAX } from "@/lib/cues";
import { pickCue } from "@/lib/pickCue";

/** One visitor, one window. In memory, so each instance counts for itself: a brake, not a wall. The model is free. */
const MAX = 20;
/** One line, also when every letter takes twelve bytes. */
const BODY_MAX = 2_000;
const WINDOW_MS = 10 * 60 * 1000;
/** Each host sets its own header, and only its own: a visitor can forge the other one. VERCEL is "1" on Vercel. */
const VISITOR_HEADER = process.env.VERCEL ? "x-vercel-forwarded-for" : "cf-connecting-ip";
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
  // Only our own page may ask: another site would spend our share of the model.
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return Response.json({ error: "Not from here." }, { status: 403 });
  if (Number(request.headers.get("content-length")) > BODY_MAX) return Response.json({ error: "One line, please." }, { status: 413 });
  const words = (await request.json().catch(() => null))?.words;
  if (typeof words !== "string" || !words.trim() || words.length > WORDS_MAX) {
    return Response.json({ error: "One line, please." }, { status: 400 });
  }
  // The page answers this itself. An old copy of the page, or another caller, must not send it on either.
  if (inDanger(words)) return Response.json({ cue: "crisis" });
  if (isLimited(request.headers.get(VISITOR_HEADER) ?? "local")) return Response.json({ cue: null });
  const cue = await pickCue(words);
  return Response.json({ cue: isCue(cue) ? cue : null });
}
