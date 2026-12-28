# The last three months

## Sub-features
- Three totals: merged pull requests (exact), tokens, and their cost at API list prices.
- A graph with one bar for each of the last 13 weeks. Only the highest bar has a number; the others show theirs on hover, and a hidden table has them all.
- 29 days after the last week in `lib/activity.json` the section hides itself.

## How to get to it (user POV)
Open `#one-minute` or `#five-minutes` and scroll past the jobs and studies. It is not on the poster, in ten seconds or on paper.

## Driving it
- Point at the first and the last bar: the label stays inside the page.
- `python scripts/activity.py --accounts EdudojoAI,Gargeya-Grey` prints `no new week` when the file is current. It needs `gh` signed in to both accounts.

## Gotchas
- With `--publish Gargeya-Grey/Portfolio-CV-Webpage` the script commits to `main`, which releases the site.
