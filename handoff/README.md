# Adi Sabag — Portfolio Design Guide

This folder is the **single source of truth for every design decision** behind the
Adi Sabag portfolio site. It describes *what the site looks like and how it behaves* —
not how to build it. All implementation choices are intentionally left open.

## What's in this folder

| File | What it is |
|------|-----------|
| `portfolio-reference.html` | The finished design as a single self-contained file. **Open it in any browser** to see the real thing — layout, colors, type, spacing, hover states and scroll behavior. This is the visual ground truth; when this guide and the file disagree, the file wins. |
| `SECTIONS.md` | Section-by-section breakdown with final copy, layout and behavior for the header, Hero, About, Work, Contact and Footer. Read it after this file. |
| `screenshots/` | Static captures of each section (Hero, About, Work, Contact). |
| `design-tokens.css` | The exact color, type, spacing, radius and shadow values as named variables. Reusable as-is. |
| `Adi Sabag - CV.pdf` | Source of all real content (roles, dates, skills, contact details). |

> **Note on the reference file:** the hero avatar shows an empty "drop your photo"
> placeholder because the photo lives in the browser, not the file. In the real site
> a circular headshot sits there, softly feathered into the background (see
> `screenshots/01-hero.png`).

---

## 1. The feeling

Soft, calm, confident. A near-white page with **pastel light** pooling in the corners —
lavender, pink, peach, a touch of cool blue. Lots of breathing room. Nothing is loud;
emphasis comes from one warm gradient and generous whitespace, never from borders or
heavy color. Friendly and modern, but grown-up — not playful or childish.

The whole site is **one continuous scrolling page**: Hero → About → Work → Contact → Footer.
Moving between "pages" means scrolling, never a hard page load.

## 2. Color

All values are named in `design-tokens.css`. The essentials:

**Backgrounds** — the page alternates between two near-whites for gentle rhythm:
- Page base: very pale cool white (`--bg` `#FCFBFE`)
- Alternate sections: pale lavender (`--bg-2` `#F5F3FB`) — used by About and Work
- Cards / surfaces: pure white (`--surface`)

**Text** — three weights of near-black, never pure black:
- Headings: `--ink` `#16181D`
- Body: `--ink-2` `#585A66`
- Meta / faint: `--ink-3` `#9B9CA8`

**The one signature gradient** (`--grad`): a warm sweep **pink → coral → peach**
(`#F7A8C4 → #F1907D → #F8B277`). It is the site's single hero color. Use it for:
- The primary button fill ("Download CV", "View Work")
- The small uppercase "eyebrow" labels above each section heading (as gradient *text*)
- Nowhere else — its scarcity is what makes it feel special.

**Coral** (`--accent` `#EE8A78`) is the quiet accent: the active-nav underline, the
"current job" dot in the timeline.

**Lavender** (`--lav-deep` `#8E79DD`) is secondary — used for the small contact icons.

**The logo gradient** is a separate, *more colorful* rainbow used **only** for the "AS"
monogram: blue → indigo → purple → magenta → pink → orange → yellow
(`#4EC3F0 → #5B8DEF → #9A6CE6 → #D269D6 → #F56FA1 → #FB9C5B → #F8D14E`). It is the one
place the palette gets vivid.

## 3. Type

One typeface throughout: **Plus Jakarta Sans** (a friendly geometric sans), weights 400–800.

- **Hero name** — very large, weight 800, tight letter-spacing, two short lines
  ("Hi, it's me / Adi."), single ink color (not gradient).
- **Section headings** — large, weight 800, tight tracking, often broken across two lines.
- **Eyebrows** — small uppercase label with wide letter-spacing, painted in the warm
  gradient, sitting above each section heading ("ABOUT ME", "EXPERIENCE", "CONTACT").
- **Body** — comfortable line-height (~1.8), secondary-ink color, kept to a readable
  measure (never full-width).
- **Micro-labels / chips** — small, semibold, faint ink.

Full type ramp with exact sizes is in `design-tokens.css` (the `.ds-*` classes).

## 4. Shape, depth & motion

- **Corners:** soft. Cards ~24px radius, small tiles ~12–14px, buttons fully rounded (pills).
- **Shadows:** diffuse and slightly violet-tinted — they read as *glow*, not hard drop
  shadows. Two levels: a barely-there `--shadow-sm` and a soft lifted `--shadow-md`.
  Gradient buttons get a warm peach glow (`--shadow-glow`).
- **Glass:** the toolbox card and the small contact-detail tiles are **frosted glass** —
  mostly transparent white with a blur, letting the pastel background show through.
- **Motion is gentle:**
  - Each section **fades up** (rises a little + fades in) as it scrolls into view, every time.
  - The floating tech tiles around the hero avatar **drift** up and down slowly and
    continuously, each at its own pace.
  - Soft background blobs drift almost imperceptibly.
  - Hover: buttons and icons **lift** a few pixels; logos lift; nothing flashes or spins.
  - All easing is smooth and unhurried (~0.2s on hover, ~0.85s on scroll reveals).
