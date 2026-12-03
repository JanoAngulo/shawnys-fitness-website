# Shawny's Fitness

Marketing site and member dashboard for a boutique strength gym in Hagonoy,
Bulacan. Built with Nuxt 4 — server-rendered public pages, a client-side
dashboard, and a hand-written design system called **THE GRIND**.

> **Front end only.** There is no API, database or auth behind this. Forms
> validate and then resolve locally, and the dashboard works from seeded
> in-memory state. See [Status](#status) before wiring anything to it.

---

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with HMR |
| `npm run build` | Production build into `.output/` |
| `npm run preview` | Serve the production build |
| `npm run generate` | Static prerender |

Needs Node 20 or newer (Nuxt 4 requirement).

---

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero, tempo marquee, benefits, programs, how it works, membership and blog teasers, fuel bar, closing CTA |
| `/about` | Gym story, values, credentials |
| `/membership` | Single all-access plan, monthly pricing, FAQ |
| `/testimonials` | Featured member quote, story grid, training footage |
| `/blog` | Lead article, category filter chips, post grid, subscribe |
| `/contact` | Enquiry form with goal picker, business details, map link |
| `/login`, `/signup` | Auth forms on the `AuthShell` layout (`layout: false`) |
| `/dashboard` | Member area — `dashboard` layout, `robots: noindex` |

`app/error.vue` handles 404 and 500 in-brand, with header, footer and a route
back home.

### Dashboard

Four sections, switched by a key injected from `layouts/dashboard.vue` rather
than by route:

- **Overview** — membership dates, payment status, editable profile
- **Exercise Library** — 18 exercises from `app/utils/exercises.ts`, filterable
  by muscle and equipment, each with a photo and a detail modal
- **Routine Builder** — build a routine from library exercises, set reps and
  weight, kg/lb toggle
- **Progress** — log lifts, see history

---

## Design system — THE GRIND

Everything lives in [`app/assets/css/main.css`](app/assets/css/main.css) as
custom properties and a small set of utility classes. No Tailwind utilities are
used in templates, despite Tailwind arriving as a `@nuxt/ui` dependency.

**Colour** — `#90FF02` lime on near-black `#1E1E1E`, with a stepped surface
scale (`--color-ink-900`, `--color-surface`, `--color-surface-2`) and hairline
dividers.

**Type** — Orbitron for logo and technical labels, Anton for headings, General
Sans for body. Sizes are fluid `clamp()` steps from `--fs-eyebrow` to
`--fs-mega`.

**Shared classes** — `.container`, `.section`, `.block-head`, `.btn`
(`--ghost`, `--block`), `.card`, `.eyebrow`, `.swipe` (lime highlight bar),
`.stroke` (outlined text), `.tag`, `.reveal`.

**`.photo`** — one treatment every image passes through: grayscale 0.5, raised
contrast, a dark floor gradient and a lime radial cast, so stock from a dozen
different shoots reads as one gym. Colour returns on hover and focus.

Mobile-first throughout; breakpoints go up from there.

---

## How a few things work

**Intro loader.** `AppLoader` covers the first paint. The flag lives in
`useSiteLoading()` (a `useState` boolean) because `app.vue` renders the
`site-loading` class through `useHead` — unhead re-applies `htmlAttrs` on every
route change, so a class stripped straight off `documentElement` comes back on
the next navigation and hides the page. Keep the flag in state.

**Scroll reveal.** `useScrollReveal()` runs in `layouts/default.vue` and gives
`.reveal` elements `.is-visible` via an IntersectionObserver, re-scanning on
`page:transition:finish`. No-ops under `prefers-reduced-motion`.

**Scroll behaviour.** `app/router.options.ts` jumps to the top *instantly* on
navigation. `scroll-behavior: smooth` plus an `out-in` page transition
otherwise reads as the old page sliding away. Anchors still scroll smoothly,
and back/forward keep their position.

**Icons.** Lucide, through `<UIcon>`, with `@iconify-json/lucide` installed so
they resolve locally instead of over the network.

---

## Accessibility

Built in, worth keeping: `lang="en"` on `<html>`, labelled inputs with
`autocomplete`, `aria-label` on icon-only buttons, a 2px lime `:focus-visible`
ring at 3px offset, `NuxtRouteAnnouncer` for route changes, and
`prefers-reduced-motion` honoured by the loader, the marquee, scroll reveal and
page transitions.

---

## Media

All media in `public/media/` is free stock — Pexels photos and Mixkit clips,
downloaded and re-encoded (WebP stills, unmodified MP4). None of it was shot at
the real gym.

Sources, licences and the exact dimensions for each slot are in
[`public/media/ATTRIBUTIONS.md`](public/media/ATTRIBUTIONS.md). Keep the
filenames when swapping in real photography and no markup changes.

Two deliberate choices, both to avoid presenting strangers as real members:

- The Stories page has no before/after block. Stock photos there would have
  paired invented results with a named member.
- Exercise modals play a clip only for `curl`, `kb-swing` and `lunge`, where
  the footage matches the movement. Everything else shows its reference photo,
  labelled as one.

---

## Structure

```
app/
├─ app.vue                 # Loader, layout, site-reveal shell
├─ error.vue               # 404 / 500
├─ app.config.ts           # @nuxt/ui colour aliases
├─ router.options.ts       # Scroll behaviour
├─ assets/css/main.css     # THE GRIND — tokens, utilities, transitions
├─ components/             # AppHeader, AppFooter, AppLoader, AuthShell,
│                          # Logo, TempoMarquee
├─ composables/            # useScrollReveal, useSiteLoading
├─ layouts/                # default, dashboard
├─ pages/                  # One file per route
└─ utils/exercises.ts      # 18-exercise dataset + filter constants
public/
├─ media/                  # Stock photos, clips, ATTRIBUTIONS.md
├─ favicon.svg, favicon.ico
└─ robots.txt
```

---

## Status

Done: every page, the full dashboard UI, the design system, media,
accessibility pass, SEO meta per page, error page.

Not built — these are the backend half of
[`shawnys-website-flow.md`](shawnys-website-flow.md):

- Real auth. `/login` pushes to `/dashboard` on any filled-in form; `/signup`
  does the same. No session, no password hashing, no reset or verification.
- Persistence. Profile edits, routines and logged workouts live in component
  state and reset on reload.
- Form delivery. `/contact` sets a `sent` flag; nothing is emailed or stored.
- Blog articles. Every post card links back to `/blog`; there are no article
  pages.
- Progress charts.

Dependencies are kept to what the site actually uses. `@nuxt/image` and the
TipTap packages were removed — stills are pre-sized at build time and served as
plain `<img>`, and nothing uses a rich-text editor. Dropping them cut the
production output from 27 MB to 3.7 MB, mostly `sharp`'s native binaries.
