# Section-by-Section Spec

Read alongside `portfolio-reference.html` and the `screenshots/` folder. Exact copy is
quoted so it can be reused verbatim. All real content comes from `Adi Sabag - CV.pdf`.

---

## Sticky header (all sections)

- Spans the full width, **transparent** while over the hero so the gradient shows
  through — no visible bar or dividing line. Once the page is scrolled, it gains a
  translucent frosted-white background and a hairline shadow.
- **Left:** the rainbow "AS" monogram tile + "Adi Sabag" wordmark.
- **Center:** four text links — **Home · About · Work · Contact**. The link for the
  section you're currently viewing is bolded and gets a short **coral underline**; it
  updates live as you scroll.
- **Right:** a **"Download CV"** pill button filled with the warm gradient, with a small
  download arrow. Opens the CV PDF.

## 1 — Hero  (`screenshots/01-hero.png`)

Two columns, vertically centered, full viewport height.

- **Left:** the big name **"Hi, it's me / Adi."** (two lines, single ink color), then a
  short intro paragraph: *"Full-stack developer in Tel Aviv with 5+ years owning features
  end-to-end — architecture, state design, APIs and deploy."* Below it, **one** gradient
  pill button: **"View Work →"**. (There is intentionally no second button.)
- **Right:** a **circular headshot** sitting inside a soft peach-pink glow. The photo has
  no hard frame — its edges are feathered so it melts into the glow. Around it, **four
  floating app-tile logos drift gently**: Angular, TypeScript (blue "TS" tile),
  JavaScript (yellow "JS" tile) and Node.js. Each tile is a small white/colored rounded
  square, slightly rotated, bobbing at its own rhythm.
- **Background:** pastel light pools — lavender top-center, pink upper-right, blue
  left — over the near-white page, with two large soft blobs drifting slowly.

## 2 — About  (`screenshots/02-about.png`)

On the pale-lavender background. Two columns.

- **Left:** eyebrow **"ABOUT ME"**, heading **"I own features from / idea to deploy."**,
  then one short paragraph: *"My focus is Angular and state-management architecture,
  RESTful APIs, and AI-assisted workflows with Cursor and Claude Code. I care about clean,
  maintainable code and clear separation of concerns."*
  Below that, **personal details in a 2×2 grid**, each as a small **frosted-glass icon
  tile + label**: 📍 Tel Aviv, Israel · 📞 052-702-1356 · ✉️ adisabag5@gmail.com · in LinkedIn.
  (Icon only + value — no field titles.)
- **Right — the "Toolbox" card:** a **frosted-glass** rounded card (clearly translucent,
  the background shows through). Eyebrow **"TOOLBOX"** at the top, then a single block of
  **brand technology logos** with **no category headings and no tile borders** — the
  logos float directly on the glass, each casting a soft shadow so it "pops" off the card,
  and lifts on hover. Logos shown: Angular, TypeScript, RxJS, Sass, Node.js, Express,
  Java, MySQL, Git, Jenkins, AWS, Postman, Linux.

> History: this card began as a separate "Skills" section. It was merged into About, the
> category labels (Frontend/Backend/Databases) were removed, and the tiles made borderless.
> Keep it that way.

## 3 — Work / Experience  (`screenshots/03-work.png`)

On the pale-lavender background. Single centered column, max ~880px wide.

- Eyebrow **"EXPERIENCE"**, heading **"Where I've shipped."**
- A **ruled timeline** of three roles, each a row split into a left date column and a
  right detail column, separated by hairline rules:
  1. **2024 — Now** *(marked current: coral dot with a soft halo, date in coral)* —
     **Front-End Developer, Pontera · Tel Aviv.** Tags: Angular, Nx, Facade Pattern, Domain-Driven.
  2. **2022 — 2024** — **Front-End Developer, Browsi · Tel Aviv.** Tags: Angular, RxJS, Auth0, CI/CD.
  3. **2020 — 2022** — **Full-Stack Developer, Sendi.io · Tel Aviv.** Tags: Angular, Node.js, MySQL, Google Maps API.
- Each role has a one-paragraph summary (verbatim text in the reference file) and a row of
  small pill tags. Only the current role is accented; the others are quiet/neutral.

## 4 — Contact  (`screenshots/04-contact.png`)

Back on the near-white page, **centered**, with pink + lavender light pooling top and bottom.

- Eyebrow **"CONTACT"**, big heading **"Let's talk."**, then: *"Open to new full-stack and
  front-end roles. The fastest way to reach me is email — I'll get back to you quickly."*
- Below, **four brand-colored icons** in a centered row, **no buttons, no tiles, no
  borders** — just the icons in their original brand colors with a soft drop-shadow,
  lifting on hover: **LinkedIn** (blue), **Gmail** (red), **WhatsApp** (green),
  **Phone/Call** (green).

## Footer

Slim band on the pale-lavender background, hairline top border.
- Left: rainbow "AS" monogram + "Adi Sabag".
- Right: text links — About · Work · Contact · LinkedIn.
- Bottom line: *"© 2026 Adi Sabag — Full-Stack Developer, Tel Aviv."* and *"Built with care."*

---

## Assets & content notes

- **Headshot:** user-provided; circular, feathered into the background. Not included as a
  file (it lives in the browser in the reference). Supply a real photo.
- **Technology logos:** standard official brand marks (Angular, TypeScript, RxJS, Sass,
  Node.js, Express, Java, MySQL, Git, Jenkins, AWS, Postman, Linux). In the reference they
  load from a public icon CDN — source clean local copies for production.
- **CV:** `Adi Sabag - CV.pdf` — links from the "Download CV" button.
- **Contact:** email `adisabag5@gmail.com`, phone/WhatsApp `+972 52-702-1356`,
  LinkedIn (placeholder link in the reference — swap in the real profile URL).
- All section copy in this guide is final and may be used verbatim.
