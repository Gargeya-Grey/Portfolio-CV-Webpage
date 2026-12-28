# Dial, views and menu

## Sub-features
- Poster: the question with three buttons. Other views: a slider, the same three buttons, the light switch, "Write to me", and in five minutes the section links.
- `html[data-view]` is `poster`, `ten`, `one` or `five`.
- Below 960px a menu button opens a modal `<dialog id="mobile-navigation">` with focus containment and Escape to close.

## How to get to it (user POV)
Press a time on the poster, or drag the knob.

## Driving it
- Arrow keys, Home and End on `#dial` move one stop, to the first and to the last.

## Gotchas
- Never call `history.pushState` of the page here: see the comment in `go()` in `lib/view.ts`.
