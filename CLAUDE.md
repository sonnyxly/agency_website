# Agency Website — Project Brief

## What This Project Is

A premium, single-page portfolio/landing page for a Vietnamese web design agency. Its sole purpose is **lead generation** — convincing Vietnamese SMB (Small and Medium Business) owners to fill out the contact form and book a website service.

The site is currently a blank Vite starter. Everything needs to be built from scratch on top of it.

---

## Tech Stack

| Layer | Tool | Notes |
|---|---|---|
| Framework | React 19 + Vite 8 | Already scaffolded in `/app` |
| Styling | TailwindCSS | **Not yet installed** — must be added |
| Animations | Framer Motion | **Not yet installed** — must be added |
| Icons | `lucide-react` | Lightweight, acceptable to add if needed |
| Language | Vietnamese only | No i18n routing, no English fallback |

**Install commands needed before building:**
```bash
cd app
npm install tailwindcss @tailwindcss/vite framer-motion lucide-react
```

---

## Project File Structure

```
agency_website/
├── app/                        ← Vite project root (run all npm commands here)
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png        ← Main hero image asset (exists)
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── App.css
│   │   ├── App.jsx             ← Main page — all section code goes here or in sub-components
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── design/
│   └── design.png              ← Visual mockup for reference
├── docs/
│   └── prompt.txt              ← Original brief
└── CLAUDE.md                   ← This file
```

**Important:** All `npm` commands must be run from `/app`, not the repo root.

---

## Design Language

- **Theme:** Dark (deep charcoal/near-black backgrounds)
- **Text:** White / off-white primary, muted gold accents optional
- **Headings:** Premium Serif font (e.g., `Playfair Display` from Google Fonts)
- **Body copy:** Clean Sans-Serif (e.g., `Inter`)
- **Vibe:** Luxury, high-end, polished — "on steroids" visual quality
- **Animations:** All scroll-triggered animations, fade-ins, and hover states via **Framer Motion only**

---

## Required Page Sections (in order)

1. **Hero** — High-impact headline (`"Website doanh nghiệp — đúng tầm"`), value proposition, CTA button, entrance animations
2. **Portfolio / Projects** (`"Những gì chúng tôi đã làm"`) — Grid of past work cards with smooth hover effects; use Unsplash placeholder images
3. **About / Team** — Core team members with portrait images and titles
4. **Process** — 4 steps: Discovery → Design → Build → Launch
5. **Contact** — Lead-gen form: Name, Email, Message fields + elegant submit button

---

## Key Constraints

1. **No complex logic.** No Redux, no global state management, no backend API calls. Use `useState` only where strictly necessary (e.g., form input).
2. **Simple and semantic.** Use HTML5 semantic tags. Mobile-responsive via Tailwind utility classes.
3. **Placeholder images.** Use Unsplash URLs for any image not present in `/assets`.
4. **No unnecessary abstractions.** Keep logic flat. Sub-components are fine but don't over-engineer.
5. **All copy in Vietnamese.** Every visible string on the page must be in Vietnamese.

---

## Current State of the Code

**The site is built.** The single-page agency site is implemented and verified (lint clean, production build passes, dev server serves correctly).

- `App.jsx` composes the sections: `Navbar → Hero → Portfolio → About → Process → Contact → Footer`.
- Components live in `src/components/` (one file per section) + `src/components/ui/Reveal.jsx` (the shared Framer Motion scroll-reveal primitive).
- **All Vietnamese copy + data (projects, team, process, contact CTAs, footer) lives in `src/data/content.js`** — edit that one file to change content, images, or links.
- Styling: **Tailwind v4** via `@tailwindcss/vite` (plugin added in `vite.config.js`). Theme tokens (`--color-ink`, `--color-clay`, `--font-serif`, etc.) and base resets are in `src/index.css` — no `tailwind.config.js` / PostCSS file.
- Fonts: **Playfair Display** (serif headings) + **Inter** (sans body), loaded via Google Fonts `<link>` in `index.html` with the Vietnamese subset.
- `App.css` was deleted (consolidated into `index.css`).
- Contact form: controlled `useState`, client-side validation, local "thank you" success state — **no backend**. To send real leads, replace the `setSubmitted(true)` block in `Contact.jsx` with a `fetch()` to Formspree/EmailJS.
- Placeholders to replace: contact CTA `href`s (all `#`) and `sublabel`s, footer links, and the Unsplash image URLs in `content.js`.
- Existing starter assets (`react.svg`, `vite.svg`, `hero.png`) remain on disk but are unused.

---

## Development Workflow

```bash
# From the /app directory:
npm install          # install deps
npm run dev          # start dev server (hot reload)
npm run build        # production build
npm run preview      # preview production build locally
```

---

## Decisions Still Open

- Agency name and tagline (use a convincing placeholder if not provided by user)
- Actual team member names and portraits (use placeholder images/names)
- Real portfolio project names and screenshots (use Unsplash placeholders)
- Whether to wire the contact form to a backend/email service (currently: no backend, just UI)
