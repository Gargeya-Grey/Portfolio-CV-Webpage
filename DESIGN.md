# Digital CV design direction

This is the professional, shareable overview of Gargeya's work at `cv.sgargeya.com`. The companion personal website (`sgargeya.com`) is the broader home for his projects, writing, and interests.

## Visual identity & palette

The CV uses an **Architectural Atelier & Stagecraft** direction pairing high-contrast editorial typography with the linen and charcoal palette of sgargeya.com (`app/globals.css`).

- **Typography (`app/layout.tsx`):**
  - `Instrument Sans` carries display headings, UI controls, and body copy (`font-weight: 500`, tracking `-0.038em` to `-0.048em` on headlines).
  - `Instrument Serif` (italic) acts as the editorial counterpoint in headings (`h1 em, h2 em, h3 em`), the hero signature, and evidence figures (`.evidence-num` with positive letter spacing and `lining-nums tabular-nums`).
  - `IBM Plex Mono` marks real metadata: dates, section indices, and location/counts.
- **Light mode (Linen):** `--paper: #ede9e0`, `--paper-raised: #f7f4ec`, `--sage: #e2dcd0`, `--ink: #1c1915`, `--ink-2: #5b544a`, hairlines `--rule: #d6cec0`, and accent `--leaf: #e85d04` / `--leaf-ink: #9e3d00`. **The light mode is never near-white and has no pure white cards** (owner, 28 Dec 2026: near-white looked "whitewashed", "harsh white"): no page background above about L* 93.
- **Dark mode (Charcoal):** `--paper: #141210`, `--paper-raised: #1d1a17`, `--sage: #191613`, `--ink: #efeae0`, `--ink-2: #b5ac9e`, specular rims (`--surface-rim`), and amber accents (`--leaf: #ff8000` / `--leaf-ink: #ff9f45`). No pure white text.
- **Theme toggle (`components/ThemeToggle.tsx`):** Uses the View Transitions API (`document.startViewTransition`) with a single-phase circular iris reveal blooming from the click origin (`600ms`, `cubic-bezier(0.65, 0, 0.35, 1)`), freezing element transitions via `.theme-transitioning` so snapshots capture cleanly. Respects `prefers-reduced-motion: reduce`, persists in `localStorage.theme`, and falls back to the system preference via the init script in `app/layout.tsx`.
- **Navigation (`components/Navigation.tsx`):** Frosted pill bar with a GPU-composited gliding active indicator (`.nav-active-pill`) positioned from cached section offsets so scrolling never triggers layout thrashing.

## The hero stage (`components/Hero.tsx`, `components/HeroStage.tsx`)

- Framed with an editorial sans identity line (`AI Engineer · Founder · Humanist`), display heading, serif-paired signature, current role link, bio, and dual CTAs.
- Backdrop layers (`HeroStage.tsx`): overhead Fresnel beam, damped pointer-following spotlight (`--mx, --my`, skipped on touch devices), precision `28px` radial dot matrix (ambient perimeter + spotlight-lit amber dots), counter-rotating Vernier astrolabe SVG dials (paused automatically via `IntersectionObserver` when scrolled off-screen), horizon hairline, and fine grain.

## CV structure

1. **Hero (`#bio`):** Introduction, current role at Edudojo.ai, and direct paths to experience and contact.
2. **Profile summary (`components/ProfileSummary.tsx`):** Location, LinkedIn/GitHub/Print actions, and three linked evidence cards (`01` published computer vision research, `02` Imperial flight-control research, `03` RVS operational impact).
3. **Experience (`#ventures`, `components/Ventures.tsx`):** Sticky numbered intro (`01`), highlighted current role card (`Edudojo.ai`), chronological experience (`Evvolv`, `RVS Consensus+`, `Imperial College London`), and hospitality interlude.
4. **Education (`#education`, `components/Education.tsx`):** Two-column monograph cards (`QMUL`, `UPES`).
5. **Selected work (`#lab`, `components/Lab.tsx`):** Filterable project toolbar (`All work`, `Code & tools`, `Research`, `Writing`), featured voice tools (`Odicto`, `Odicto Mobile`), and ruled research/repository index.
6. **Contact & footer (`#contact`, `components/Footer.tsx`):** Charcoal stage band with direct email + clipboard copy feedback, social links, and `sgargeya.com` portal card.

No activity numbers with a date unless something keeps them current: an old date is worse than no date.

## Performance & print

- Zero runtime animation library overhead: `ScrollProgress.tsx` uses CSS `animation-timeline: scroll()` with a passive `rAF` fallback; below-the-fold sections use `content-visibility: auto` on screen and reset to `content-visibility: visible` in `@media print`.
- `@media print` renders a light A4 monograph, strips decorative chrome, keeps entries intact, and exposes all filtered projects.
