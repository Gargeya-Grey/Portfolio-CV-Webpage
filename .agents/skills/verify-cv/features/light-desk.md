# Light desk

## Sub-features
- The visitor types one line; the lights, the list and his words answer. "Clear the lights" undoes it. In one minute the line stands on top and the rows that answer come first.

## How to get to it (user POV)
Open `/` and type in the light field in the orange band. A phone on its side does not have the field.

## Driving it
- `.cue-field input`, then Enter. `.says` is the answer, `.cast li[data-lit]` the rows. `html[data-listening]` is set while it waits.
- Without `OPENROUTER_API_KEY` the server answers `{"cue":null}` and the rules in `lib/cues.ts` pick. To force a reply, fulfil `**/api/cue` with `{"cue":"<id>"}`.
- `check.mjs` has 41 real lines for the rules (`LINES`), and shows every reply at five sizes under the longest line.

## Gotchas
- The replies load when the field gets the focus, not with the page.
- "I want to die" and the like must never reach `/api/cue`.
- The first cue in `REPLIES` that hears a word wins, so the order matters.
