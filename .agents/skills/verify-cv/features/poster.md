# Poster and light

## Sub-features
- Name, photo, five roles, a short introduction. Pointing at a role, or focusing it, swings the beam to it and shows its text at the right; a press keeps it, Escape lets it go. On a phone the text opens under the role.
- House lights: a dimmer with Down and Up. It moves the same light as the switch in the band.

## How to get to it (user POV)
Open `/`, or press the mark or "Poster" in the band.

## Driving it
- `.dimmer input` takes 0 to 100. Below 50, `html.dark` is set; between the ends `--lx` is inline on `html`.

## Gotchas
- The photo is his real face: no image model may draw or change it. Cutting out, cropping and new backgrounds are fine.
