# Project filters

## Sub-features
- Filter buttons All work, Code & tools, Research, Writing. The one in use is bold with an orange line (`aria-pressed="true"`), with a live count ("N entries").
- Print always shows every project, whatever the filter.

## How to get to it (user POV)
Open the five minutes and press "Projects" (`#lab`), then a filter.

## Driving it
- The count and the visible `.project-row` elements must agree: 14, 10, 3, 1.

## Gotchas
- Hidden entries use `data-filter-hidden="true"` and stay in the DOM.
