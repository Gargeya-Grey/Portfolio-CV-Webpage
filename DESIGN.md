# Digital CV design direction

The professional, shareable overview of Gargeya's work at `cv.sgargeya.com`. The companion personal website (`sgargeya.com`) is the broader home for his projects, writing, and interests.

## The idea

"It opens on the poster with his photo and name. Then the reader picks 10 seconds, 1 minute or 5 minutes, and the CV rearranges itself." (Chosen by the owner on 28 Dec 2026 from working screens.)

1. **Poster** (`components/Poster.tsx`): name, portrait, five roles, one light. The question "How long have you got?" and its three buttons are on the first screen at every size. All letters of the name can be read beside his hair, and his strongest proof stands under the headline.
2. **10 seconds** (`components/Ten.tsx`): what he changed and for whom, in a few short sentences at reading size.
3. **1 minute** (`components/Cv.tsx`): every job and study in a table with a time axis, then the tools, the papers and the last three months. Air does the separating: one thin line between rows, no grid, and `--air` between parts. Below 1100px the dates stand alone, without bars. It ends on the invitation.
   - **The invitation** (`components/Invite.tsx`, owner, 28 Dec 2026: "an invitation card"): psychology, bespoke work, consulting. Every reason has its proof beside it, and it ends with one easy thing to do. In five minutes the contact goes on from it on the same charcoal, so the page has one ending. The address stands there in full, with a button that copies it.
4. **5 minutes** (`components/Cv.tsx`, `components/Lab.tsx`, `components/Footer.tsx`): everything, with the skills, the project filters and the contact. No time bars here: the long texts need their room. A browser without JavaScript gets it too. It is always in the HTML; a search engine that runs the page sees the poster first and finds the rest in the HTML, which is an accepted trade.

The orange band (`components/Dial.tsx`) is one element in all views: at the bottom of the poster, then at the top as the dial. It is the only large orange area besides the poster's disc.

**At the top the orange fills up with the reader's time** (owner, 28 Dec 2026, from three working screens): it ends behind the time that is chosen, the rest of the strip is paper. The times stand in League Gothic. The dark end of the orange is the knob: drag it, press a time, or use the arrow keys. Below 960px the question has a row of its own, all orange, and the times fill the row under it. The section links of the five minutes stand on paper below the strip, so the times never move between the views.

## Colour

- **Light mode (linen):** `--paper: #ede9e0`, `--raised: #f7f4ec`, `--ink: #1c1915`, `--ink-2: #5b544a`. **The light mode is never near-white and has no pure white cards** (owner, 28 Dec 2026: near-white looked "whitewashed", "harsh white"): no page background above about L* 93.
- **Dark mode (charcoal):** `--paper: #141210`, `--raised: #1d1a17`, `--ink: #efeae0`, `--ink-2: #b5ac9e`. No pure white text.
- **Signal:** `#ee7d2b`, always with `#1c1915` on it. (Owner, 28 Dec 2026: the earlier `#ff7a00` "feels too strong"; on linen it looked like neon.) One orange everywhere: the strip, the disc, the portrait and the share picture. Never orange text on paper.
- **One light (`lib/light.ts`):** papers mix from `--lx` (1 day, 0 evening). `html.dark` and `localStorage.theme` hold the choice. The poster's dimmer can stop in between; it jumps over the middle greys and moves the second ink towards the first, so all text keeps 4.5:1.

## The portrait

A linocut in place of the photo (owner, 28 Dec 2026: "a part of the website rather than something as a sticker put on the top of it"). `components/Him.tsx`:

- True vector art in six inks and one orange, cut into parts: the inside of the hood, the head, the eyes, the hoodie, the two cords, and the shade of the evening. No part is a photo.
- **It looks at what the visitor looks at:** the head turns at most 1.7 degrees and the irises move towards the role that is open, else the mouse or the control in focus. The cords swing after it, never more than 10 degrees, and at the same speed on every screen. `components/Poster.tsx` sets `--look-x`, `--look-y` and `--sway`.
- **Eyes that move also blink** (owner, 28 Dec 2026: moving without a blink is "creepy"): soft, 0.4 seconds, every 2 to 7 seconds with no beat, sometimes twice, and with a long look to the side. Never with reduced motion.
- The inks are printed one after the other when the page opens (inside the SVG files). In the evening the shade leaves light only where the beam falls.
- **The eyes smile, they never stare** (owner, 28 Dec 2026: wide, bright eyes looked "cringy"): narrow openings as in his photo, whites toned to the skin, a large dark iris, a dark lash line. The skin is calm: broad planes of light, few small scratches. The teeth and the light in the eyes keep the brightest ink of the face.
- The small face in the other views is a picture of the same print, `public/img/linocut-head.webp`. When the print changes, remake it, `public/og-image.png` (`node scripts/og.mjs`, also after a change of font or orange: its letters are a picture) and the PDF, and raise the `?v=` of each picture. The photo stays only as the Person picture for search engines (`lib/seo.ts`).
- Never a retouched photo, and never a second style of portrait beside it.

## Type

League Gothic for the poster's name and job names. Geist for all else (owner, 28 Dec 2026, in place of Instrument Sans, whose letters and words stood too close). No third family. Geist is drawn tight already: never less than -0.022em on headlines, near 0 on small text.

**Letters stop growing at a window of about 1400px** (owner, 28 Dec 2026: on a big screen the ten seconds were "very hard to read"). The sentence stays at 62px or less, 21.3em wide, and stands in the middle of a big screen. More room becomes air, never bigger text. Only the poster's name and portrait grow with the window.

The poster, the ten seconds and the CV open with the same line, "I architect AI systems that ship.", so a stranger knows what he does before reading a role. **Every clause of the ten seconds says what changed for somebody** (owner, 28 Dec 2026: "They don't understand what do I mean here"): no bare company name, no "founded" as a boast, no line that needs decoding. Edudojo is tested *by* a 3,000-student institute; it is not a pilot of 3,000 students. Imperial's rank (joint 2nd, QS 2027) is new every June. The bar line says "VIP bartender" and "thousands" (owner, 28 Dec 2026): he served everyone, not only tourists. "One of the busiest in London" has no source, so it is not on the page. Outside the job list the place is "central London": a stranger may not know Leicester Square. The banks line says what the team gained (owner, 28 Dec 2026): the whole path from idea to production about 20× faster, and, on top of that, 5+ hours saved a day by his automation tools at mid-month and month end, the busiest time. He calls RVS a FinTech team. The banks stand in their own sentence, as where its data came *from*: never as the cause of the speed, and never "work for" them. A rank stands beside the university it belongs to ("a university ranked 2nd in the world"), never after the drones. No small drawings in the text (28 Dec 2026): readers took them for a help button, phone signal and a flower. The headline stands alone at full size, then one proof a line in smaller letters: four readers in a row found one block too heavy for ten seconds. The link back is "Home"; nobody knew what "Poster" opens.

## The products in use

`components/Shown.tsx`, in one and five minutes (owner, 28 Dec 2026): Edudojo's coach and Odicto over a mail, drawn in HTML in the inks of this page, so they stay sharp and follow the light. The coach's exchange is a real one from the beta, shortened as on edudojo.ai; the mail and the pill are those of Odicto's demo film. Never a real student, never an invented exchange.

## Facts

- Jobs and studies are in `lib/cv.ts`, projects in `lib/data.ts`. Every view and the print read from there; do not write a fact into a component (the ten-second sentence is the one exception: it is prose).
- Real numbers, with their source. No activity numbers with a date unless something keeps them current: an old date is worse than no date.
- **The last three months** (`components/Activity.tsx`, owner, 28 Dec 2026): merged pull requests are exact, one bar a week for 13 weeks. `scripts/activity.py` counts them and commits `lib/activity.json` to `main` every Monday. If that stops, the section hides itself four weeks later (this needs JavaScript).
- The tokens and the cost in that section are typed in by hand, with their month beside them. "120+ billion" is the owner's own figure and is not counted. The cost is an estimate at API list prices, and the page says that it was not paid. When you change one, change the other and the month.

## Motion

- Changing the view and changing the light both animate the page root, so both go through `lib/move.ts`. A new press ends the old animation; the last press always wins.
- From the poster the band, the name and the portrait travel to their new place. Between the reading times the dark words and the rows travel. Everything else fades.
- The switch in the band changes the light with a round wipe from the press (600 ms).
- `prefers-reduced-motion: reduce` turns all of it off.

## The light desk

One field, "What brings you here?", in the orange band of the poster and on a phone under his words (owner, 28 Dec 2026: "I want them to just have fun with this"). `lib/desk.ts` runs it, `lib/cues.ts` has every reply.

- **It surprises, it does not teach.** The eye in the field says that an AI picks the reply, on hover, focus or tap. It is not a line on the page (owner, 28 Dec 2026: "no point in adding this line so visible"). No percentages, no "how it did that". Replies are short, in his voice, and flatter the visitor, never him. A serious line gets a crisp answer with proof.
- **A cue:** the stage goes a third darker (0.2 s, no spinner), the house lights go down, the beam finds the row that answers and he glances at it, then looks back at the visitor (on a phone he glances down at the answer: the rows are not on the screen), then his line appears in place of the introduction. A lit row adds its proof in a few words (`proof` in `lib/cv.ts`), and on a phone the lit rows stand on the same screen as the answer. That row comes first, also when it is not on the poster otherwise. In one minute the visitor's line stands on top.
- The light is not saved. "Clear the lights" gives the old light and order back.
- **Light needs air:** a lit row's glow reaches past its words on both sides. The other rows stay readable (4.5:1).
- Every fact in a reply is also in `lib/cv.ts` or `lib/data.ts`. When you change one there, look here too.
- **Privacy:** the note behind the eye is a promise. `lib/pickCue.ts` sends the line, without addresses and long numbers, to an outside service, asks for a provider that keeps no copy, and never logs the line. Do not write "never stored": OpenRouter samples a few lines anonymously and keeps what the law asks for. A line that shows danger to life (`inDanger` in `lib/cues.ts`: English, Hindi in both scripts, common misspellings) is answered on the page and never sent; the server checks it again. No list hears everything, so the model has that cue too. A miss found later goes into `DANGER` in `check.mjs` first.
- Without the secret `OPENROUTER_API_KEY`, or after 1.2 seconds, the plain rules in `lib/cues.ts` choose.

## Addresses

`#ten-seconds`, `#one-minute`, `#five-minutes`; `#bio` or none is the poster. `#ventures`, `#education`, `#lab`, `#contact` and `#experience-<id>` open the five minutes at that place, because old links use them (`lib/view.ts`). Leaving the poster adds one step to the history and turning the dial adds none, so Back from a reading time returns to the poster. A section link is a step of its own.

## Paper

Software reads a CV before a person does (owner, 28 Dec 2026: "AI has become the entry gate"). So paper has its own layout, `components/Paper.tsx`, and it is made for that reader first:

- One column, in reading order: title, employer, place, dates, results, together for each job. Sections: Summary, Experience, Skills, Education, Projects, Publications. Three A4 pages or fewer, black on white, no photo, no page numbers (they land in the middle of the text).
- "Download PDF" gives `public/Gargeya-Sharma-CV.pdf`, the same from every browser, with author, subject and keywords. Printing from any view gives the same words.
- **After any change to `lib/cv.ts`, `lib/data.ts` or the paper layout, make the file again:** run `check.mjs`, then `python scripts/pdf.py <folder>/from-poster.pdf`, start the server again and run `check.mjs` once more. The check fails while the file and the page differ.
- Words: the standard term, spelled in full and short once ("large language models (LLMs)"), result first. A skill goes in only when a job here, a public repository or the public profile shows it. No hidden or pale text, no instructions to an AI, no invented number.
