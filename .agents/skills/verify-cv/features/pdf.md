# PDF and print

## Sub-features
- "Download PDF" in the head of the one and five minutes gives `Gargeya-Sharma-CV.pdf`: one column, six standard sections, three pages or fewer, with author, subject and keywords.
- Printing from any view gives the same words (`components/Paper.tsx`).

## How to get to it (user POV)
Pick "1 minute" or "5 minutes" and press "Download PDF", or print the page.

## Driving it
- `check.mjs` reads the print and the offered file with two PDF readers and compares them with the page.
- Look at `offered.pdf` in the folder of the pictures: no job cut in two over a page, no single word on a line.

## Gotchas
- The file is made by hand after a change of words: `python scripts/pdf.py <folder>/from-poster.pdf`. The check fails until then.
- PDF readers drop a hyphen at the end of a line, so words with a hyphen never break (`T` in `Paper.tsx`).
