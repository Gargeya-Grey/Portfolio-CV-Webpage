---
name: verify-cv
description: Launch the digital CV (Next.js, cv.sgargeya.com) locally and drive it the way a reader does, in every view, in light and dark, from 320px to 2560px, with the keyboard, and in print. Use to prove any visual, content or interaction change to the CV before reporting it done.
---

# Verify the CV

The surface is one public web page (`/`) plus a 404 page. `check.mjs` in this folder drives it in a real browser. There is no other test suite and no sign-in.

## Launch

1. Install once per checkout: `npm ci`. Needs Node 22 (`.node-version`).
2. `npx next build` (under 1 minute; it must end with the route table), then `npx next start -p 3108`. The personal website uses port 3107. While you edit, `npx next dev -p 3108` is enough to look at.

## Drive

`node .agents/skills/verify-cv/check.mjs <empty folder> [url]` (about 35 seconds; needs Microsoft Edge, a Playwright copy, see the top of the file, Python with `pymupdf`, and `pdftotext`, which comes with Git for Windows). It ends with `all passed` or names each failure, and writes the pictures and two PDFs into the folder. It covers:

- every view at fourteen sizes, by day and in the evening: contrast of all text, nothing over the edge, the question on the first screen, a link to write in every reading time;
- the dimmer in between, the switch, and the saved choice after a reload;
- old links, Back and Forward, section links, project filters;
- keyboard, dragging the knob, the menu dialog, and where the focus goes;
- the dial and the light pressed inside each other;
- the beam on every role, read from the pixels; the way back from the 404 page; the page in a later year;
- the light desk: what the rules hear, the lights, the order, clearing, and every reply at five sizes;
- the graph of the last 13 weeks: every bar, the right total, and hidden when its data is old;
- print from the poster and from a filtered list (three pages or fewer), and the page without JavaScript;
- the PDF as software reads it: PyMuPDF and `pdftotext` must both give the words of the page in the same order, for the print and for the file that "Download PDF" gives. No pale, tiny or hidden words.

Then **look at the pictures**: at least poster, ten, one and five at 1440 and 390, one evening, `dimmer-49`, `move-poster-to-one`, and the PDF pages. The script does not judge looks, and it skips the poster's name, which is a gradient. Run it against `https://cv.sgargeya.com/` a minute after a release: before that, Cloudflare can mix the old and the new files, and the script reports many 404 errors.

## Doctor

- `document.documentElement.dataset.view` is missing: the first script in `app/page.tsx` did not run.
- "offered file ... the same words" fails: the page changed and the PDF did not. Run `python scripts/pdf.py <folder>/from-poster.pdf`, then start the server again (`next start` lists `public/` only when it starts).
- `--paper` on `html` is not a mix of `#ede9e0` and `#141210`: the stylesheet did not load or the tokens changed.

## Evidence

A proof has the last line of the script, the pictures you looked at, and what you did not check. The page has no write actions; the only side effect is the clipboard (Copy email).

## Cleanup

Stop the server that you started on port 3108 and delete the folder with the pictures.
