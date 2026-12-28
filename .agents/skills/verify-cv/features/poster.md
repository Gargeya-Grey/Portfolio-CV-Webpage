# Poster and light

## Sub-features
- Name, portrait, five roles, a short introduction. Pointing at a role, or focusing it, swings the beam to it and shows its text at the right; a press keeps it, Escape lets it go. On a phone the text opens under the role.
- House lights: a dimmer with Down and Up. It moves the same light as the switch in the band.

## How to get to it (user POV)
Open `/`, or press the mark or "Home" in the band.

## Driving it
- `.dimmer input` takes 0 to 100. Below 50, `html.dark` is set; between the ends `--lx` is inline on `html`.

## Gotchas
- The portrait is a linocut in vector parts (`components/Him.tsx`, owner, 28 Dec 2026). It must stay plainly a print and look like him. It turns its head and eyes to the mouse, the role or the control in focus; with reduced motion it stays still. It blinks softly every 2 to 7 seconds.
