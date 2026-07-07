# Island Delights Jamaican Cuisine — Website

A fast, mobile-first marketing site for **Island Delights Jamaican Cuisine**, 6423
Lundy's Ln, Niagara Falls, ON. Built with **React + Vite + Tailwind CSS**, deployed
to **Netlify**. Drives three actions: **Order Online** (Uber Eats + click-to-call),
**See the menu**, and **Catering enquiries**.

---

## Quick start

```bash
npm install       # install dependencies
npm run dev       # start the dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

Requires **Node 18+** (developed on Node 24).

> **Note on Tailwind:** this project pins **Tailwind v3** on purpose. Tailwind v4
> ships a native binary that Windows Smart App Control blocks on some machines —
> v3 is pure JS and always builds. Keep it on v3 unless that constraint changes.

---

## ✏️ Where to edit content (the important part)

Everything the client changes lives in **`src/data/`** — you rarely need to touch
component code.

| To change… | Edit this file |
|---|---|
| **Menu items, prices, descriptions, tags** | `src/data/menu.js` |
| **Address, phone, email, hours, social & delivery links** | `src/data/siteConfig.js` |
| **Niagara attraction names & drive times** | `src/data/attractions.js` |
| **Customer reviews** | `src/data/testimonials.js` |
| **Colours & fonts** (brand tokens) | `tailwind.config.js` + `src/index.css` |
| **Photos** | drop files in `public/images/` and reference them (see below) |

### Editing the menu
Open `src/data/menu.js`. Each item looks like:
```js
{
  name: 'Jerk Chicken',
  price: '$16.99',                // replace [[PRICE]] with the real price
  description: 'Flame-grilled…',
  image: '/images/jerk.webp',     // or null for a text row
  tags: ['spicy', 'popular'],     // 'spicy' 🌶 · 'vegan' 🌱 · 'popular' ⭐
}
```
Change a price here and it updates **both** the homepage "popular plates" grid and
the full `/menu` page — one source of truth.

### Editing hours — two ways

**A) The owner edits them himself (no code) — via `/admin`.**
The site includes a built-in **content manager** (Decap CMS) so the owner can
change opening hours from a friendly form and have them go live automatically.
See **"Owner content manager"** below for the one-time setup.

**B) In code.** Hours live in `src/data/hours.json`. Edit the `open`/`close`
times (leave `open` blank to mark a day **Closed**), and keep `confirmed: true`
so the "confirm hours" notice stays hidden. Both the app and the JSON-LD
`openingHoursSpecification` read from this file.

### Photos & the menu cards (already wired in)
The real **logo** (`public/images/logo.avif`) and the client's **fully-designed
menu cards** are already in place. Each dish's `image` in `menu.js` is the branded
card graphic (photo + dish name + price baked in), shown on the menu page, the
Home "popular plates" grid, the gallery, and the About dish strip. The **storefront
photo** (`public/images/storefront.avif`) appears in the Home story section and on
the About page.

**To change a dish card:** re-export the card art and replace the matching file in
`public/images/` (keep the same filename). Because the **price is part of the image**,
also update that item's `price` in `src/data/menu.js` so search engines and screen
readers stay in sync.

**To add other photos** (e.g. a hero shot): export as WebP/AVIF (~1600px max), drop
in `public/images/`, then set `HERO_IMAGE` at the top of `src/sections/Hero.jsx`, or
pass `src="/images/your-file.avif"` to a `<PhotoPlaceholder>`. Any remaining
placeholder shows a clearly-marked green **`[[PHOTO]]`** box until a real image is set.

---

## 🔎 Outstanding items to confirm (all marked `[[ … ]]` in the code)

These are intentional placeholders — search the codebase for `[[` to find them all:

- **Weekly hours** — seeded 11 AM–9 PM daily from Restaurant Guru; owner should
  confirm each day (especially any closed day) via `/admin` or `src/data/hours.json`.
- **Instagram handle** — `siteConfig.js` → `social.instagram`.
- **Drive times** to attractions — `src/data/attractions.js` (set `confirmed: true`).
- **Reviews** — replace `[[REVIEW — confirm]]` with real Google/Restaurant Guru
  quotes in `src/data/testimonials.js`.
- **Catering details** — minimum order & lead time (`src/pages/Catering.jsx`).
- **Optional hero shot** — a wide moody food/interior photo for the very top of the
  Home page (`HERO_IMAGE` in `src/sections/Hero.jsx`); it's a branded green panel
  until then.

Already wired in from real sources: the **logo**, all **menu cards + prices** (Apr
2026 menu board, Med/Lrg sizing), the **storefront photo**, the **About story**
(founded May 16 2025 by Albert & Beverly Dawkins), confirmed **hours** & **5.0/250
rating**, address, phone, Uber Eats, and Facebook.

> **Breakfast & drinks:** the supplied menu board has only Main Eats, Side Vibes
> and Grab-n-Go, so those are the three menu sections. If the restaurant also
> serves breakfast/drinks, add a new section object to `src/data/menu.js` and it
> will appear automatically (including in the sticky category nav).

---

## 🚀 Deploy to Netlify (primary host — do not use Vercel)

### Option A — Git-based (recommended)
1. Push this repo to GitHub/GitLab/Bitbucket.
2. In Netlify → **Add new site → Import an existing project**, pick the repo.
3. Netlify reads `netlify.toml` automatically:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - SPA redirect (`/* → /index.html`) is already configured.
4. Deploy. Every push to the main branch auto-deploys.

### Option B — Netlify Drop (no Git)
1. Run `npm run build` locally.
2. Drag the **`dist/`** folder onto **app.netlify.com/drop**.

### Pointing the domain (later step)
When ready, in Netlify → **Domain settings**, add `islanddelights.ca` and follow
the DNS instructions (update the domain's records at the current registrar to point
at Netlify). Do this only once you're happy with the site.

> **Other hosts** (Cloudflare Pages, GitHub Pages, Render static) work too — same
> build command and `dist` output. **Vercel is intentionally not used.**

---

## 👤 Owner content manager (edit hours yourself — no code)

The owner can change opening hours (and, later, anything else we add) at
**`https://www.islanddelights.ca/admin`** using **Decap CMS** — a free, git-based
editor. Edits are saved to the site's repo and Netlify rebuilds automatically, so
they go live in about a minute. No coding, no monthly fee.

### One-time setup (do this once, after the site is deployed to Netlify)
1. Deploy the site to Netlify (see deploy section above). Decap only works on the
   live Netlify site, not on `localhost`.
2. In **Netlify → Site configuration → Identity**, click **Enable Identity**.
3. Under **Identity → Registration**, set it to **Invite only** (so only invited
   people can log in).
4. Under **Identity → Services → Git Gateway**, click **Enable Git Gateway**.
5. Go to the **Identity** tab → **Invite users** → enter the owner's email.
6. The owner gets an email → clicks **Accept the invite** → sets a password. The
   site sends them to `/admin` automatically.

### Day-to-day (what the owner does)
1. Go to **islanddelights.ca/admin** and log in.
2. Open **Website Settings → 🕒 Opening Hours**.
3. Change the "Opens at" / "Closes at" times for any day (clear "Opens at" to mark
   a day **Closed**).
4. Click **Publish**. The site updates within ~1 minute. Done.

> **Files behind it:** `public/admin/index.html` + `public/admin/config.yml`
> (the editor), editing `src/data/hours.json`. To let the owner edit more later
> (e.g. menu prices), move that data to a JSON file and add a collection to
> `config.yml` — the pattern is already there for hours.
>
> **Want instant edits with no rebuild?** That needs a small database + serverless
> function (e.g. Netlify Blobs). The git-based approach above is simpler and free;
> ask if you'd prefer the instant version.

---

## 📬 Forms (Netlify Forms — no backend needed)

Contact and Catering forms submit via **Netlify Forms**. The detection stubs live
in `index.html` (two hidden static forms) so Netlify registers them at build time;
the React forms POST to them with a matching `form-name`.

- Submissions appear in **Netlify → Forms**. Add email notifications there.
- Includes a honeypot field for spam, client-side validation, and clear
  success/error states with a visible phone/email fallback.
- **Local dev note:** there's no Netlify backend locally, so a submit shows the
  success state as a demo (it does not actually send). It works for real once
  deployed to Netlify.

---

## 🧭 Project structure

```
island-delights/
├─ public/
│  ├─ images/            # your photos (add here) + og-default.jpg for social sharing
│  ├─ favicon.svg
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ main.jsx           # entry + font imports
│  ├─ App.jsx            # routes + scroll restoration
│  ├─ index.css          # Tailwind + brand tokens + signature flag-cut styles
│  ├─ lib/seo.js         # per-page <title>/meta + Restaurant JSON-LD
│  ├─ data/              # ← EDIT CONTENT HERE (menu, siteConfig, attractions, testimonials)
│  ├─ components/        # Header, Footer, Button, DishCard, Marquee, forms, …
│  ├─ sections/          # Home page sections (Hero, PopularPlates, TourismSection, …)
│  └─ pages/             # Home, Menu, About, Catering, Contact, Gallery, NotFound
├─ index.html            # meta defaults + Netlify form stubs
├─ tailwind.config.js    # palette + font tokens
├─ netlify.toml          # build + SPA redirect
└─ README.md
```

---

## 🎨 Design system (at a glance)

- **Palette:** Jamaican flag — deep green (identity), gold (all CTAs), scotch-bonnet
  red (rare spice/heat accent), warm cream background. Tokens in `tailwind.config.js`.
- **Type:** **Anton** (display), **Plus Jakarta Sans** (body), **Caveat** (one
  hand-lettered word per section). Self-hosted via `@fontsource` — no external
  requests.
- **Signature element:** the **Jamaican-flag diagonal "cut"** on dark sections +
  a green→gold banded rule under headings + oversized patois dish names.
- **Motion:** subtle scroll-reveal, marquee, hover lifts — all respect
  `prefers-reduced-motion`.

---

## ♿ Accessibility & SEO

- Semantic landmarks, one `<h1>` per page, keyboard-navigable, visible gold focus
  rings, 44px+ tap targets, labelled form fields with announced errors.
- Per-page `<title>`/description + Open Graph tags (`src/lib/seo.js`), `Restaurant`
  JSON-LD on Home & Contact, `robots.txt` + `sitemap.xml`, `lang="en-CA"`.
- **OG image:** add `public/images/og-default.jpg` (a great food shot, ~1200×630)
  for nice link previews when the site is shared.

## 📈 Analytics (optional)
No tracking is included by default. To add privacy-friendly **Plausible**, drop its
`<script>` into `index.html` with your domain, or add a GA4 snippet — a good spot is
just before `</head>`.
```
