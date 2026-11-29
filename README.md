# Mithun Sharma & Associates — website

A React rebuild of [camithunsharma.netlify.app](https://camithunsharma.netlify.app/) for
**Mithun Sharma & Associates, Chartered Accountants, Jammu** (ICAI FRN 027063N).

Every fact, service, FAQ, address and disclaimer from the previous site is carried over
word for word. The visual language is new: warm paper, deep ink, one brass accent,
an editorial serif for headings, and a document-like information architecture.

---

## Stack

| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Hand-written CSS with design tokens (`src/styles/index.css`) — no UI framework |
| Animation | CSS transitions + one IntersectionObserver reveal; no animation libraries |
| Fonts | Self-hosted Newsreader (display), Instrument Sans (text), IBM Plex Mono (codes) |
| Icons | Authored SVG set (`src/components/Icon.tsx`), one stroke weight |
| Hosting | Vercel (`vercel.json` included) |

Runtime dependencies: `react`, `react-dom` only. Total JS ≈ 79 kB gzipped.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run typecheck  # TypeScript only
```

Node 20+ is required (`engines` in `package.json`). Vercel uses Node 22 by default.

---

## Editing content

**All copy lives in one file: [`src/data/site.ts`](src/data/site.ts).**

| Export | What it controls |
|---|---|
| `firm` | Name, proprietor, FRN, membership number, address, phone, email, hours, map coordinates |
| `intro` | The hero paragraph |
| `about` | The "The firm" section paragraph |
| `services` | The eight practice areas — title, description, statutory codes, enquiry label |
| `enquiryOptions` | Options in the WhatsApp enquiry form |
| `faqs` | Questions and answers |
| `districts` | Areas served |
| `disclaimer` | The ICAI disclaimer in the footer |
| `navItems` | Header/footer navigation |

Add a service by appending an object to `services`; the accordion, the mobile chips and
the enquiry pre-fill pick it up automatically. If you add a new enquiry label, add the
same string to `enquiryOptions`.

Copy that lives in components: section titles/notes (`PracticeAreas`, `Firm`, `Coverage`,
`Faq`, `Contact`), button labels, and the form's helper text.

### Contact details

Phone, email and hours appear in the header sheet, hero, contact section and footer, and
are all read from `firm`. The map links are built in `src/lib/links.ts` from the address
and coordinates — update `firm.geo` and the Google Maps place ID there if the office moves.

The enquiry form has **no backend**. It composes a message and opens WhatsApp
(`https://wa.me/919419137206?text=…`), exactly like the previous site.

---

## Design notes

- **Palette:** paper `#f7f4ed`, ink `#121915`, brass `#7c5c21` (one accent). A dark theme
  mirrors the palette and follows the `.theme-toggle` button, persisted in `localStorage`
  under `msa-theme`.
- **Type:** Newsreader for display (self-hosted latin subset, 22 kB), Instrument Sans for
  body, IBM Plex Mono only for statutory codes, labels and figures.
- **Grid:** single column on phones; the practice list becomes a two-column ledger row
  (title / codes) from 860 px; the hero splits at 960 px; the desktop nav appears at 1024 px.
- **Motion:** one authored reveal (hero lines rise, plate settles), section reveals on
  scroll, 150–400 ms state transitions. `prefers-reduced-motion` is fully honoured and
  never hides content.
- **Accessibility:** skip link, visible focus rings, keyboard-operable accordions with
  `aria-expanded`/`inert`, focus-trapped mobile menu, labelled form fields with inline
  errors, 4.5:1+ text contrast in both themes. Passed axe-core (WCAG 2.1 A/AA +
  best-practice) at 390/768/1440 px in light and dark, including the open menu.
- **SEO:** title/description/OG/Twitter tags, canonical, JSON-LD (`AccountingService`,
  `Person` as founder, `FAQPage`), `robots.txt`, `sitemap.xml`, semantic headings.
- **Print:** a clean leave-behind sheet — navigation, forms, map and controls are removed
  and the dark band prints as black on white.

---

## Project structure

```
index.html                 meta tags, JSON-LD, font preloads, theme bootstrap, noscript fallback
vercel.json                build settings, cache + security headers
public/
  favicon.svg              monogram favicon
  apple-touch-icon.png     180 px app icon
  og.png                   1200×630 social card
  fonts/                   self-hosted woff2 subsets
  robots.txt, sitemap.xml
src/
  main.tsx                 React entry
  App.tsx                  page composition + enquiry/service state
  data/site.ts             ← all content
  lib/links.ts             WhatsApp, tel, mailto, map URLs
  hooks/                   theme, office open/closed, reveal, scroll-spy, copy
  components/              Header, Hero, Seal, PracticeAreas, Firm, Coverage, Faq,
                           Contact, Footer, Icon, Mark
  styles/index.css         tokens, layout, components, motion, print
reference/current-site.html  snapshot of the previous site (content source of truth)
```

---

## Deploying

### 1. Push to GitHub

The repository is already initialised and committed. To publish it:

```bash
git remote add origin https://github.com/dishantsharma7/ca-mithun-sharma.git
git push -u origin main
```

### 2. Import into Vercel

1. Open [vercel.com/new](https://vercel.com/new) and import
   `dishantsharma7/ca-mithun-sharma`.
2. Vercel auto-detects Vite. The defaults are already enforced by `vercel.json`:
   **Framework** Vite · **Build command** `npm run build` · **Output** `dist`.
3. No environment variables are needed. Click **Deploy**.

Every push to `main` then redeploys production; pull requests get preview URLs.

### 3. Domain

Vercel will assign `https://ca-mithun-sharma.vercel.app` if it is available. If it
assigns a different hostname, update the absolute URLs once (they are all the same
string):

- `index.html` — canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD (`url`, `@id`, `image`)
- `public/robots.txt` — `Sitemap:` line
- `public/sitemap.xml` — `<loc>`

Then add a custom domain in **Vercel → Settings → Domains**. Keeping the canonical
aligned with the live domain matters for search; tell me the final URL and I will
update it in one pass.

### Notes

- The site is fully static: no server, database or environment variables.
- The enquiry form has no backend — it opens WhatsApp, exactly like the previous site.
- The map is a standard Google Maps embed (no API key).

## Verification performed

- `npm run build` (TypeScript + Vite) — clean.
- Chrome DevTools: no horizontal overflow at 320/360/390/768/900/960/1024/1280/1440/1920 px.
- axe-core: 0 violations, light + dark, 390/768/1440, menu open and closed.
- Interaction tests: anchor offsets under the fixed header, service → enquiry pre-fill and
  focus transfer, empty-name validation, WhatsApp message encoding, theme persistence,
  menu focus trap + Escape, single-open accordions with inert closed panels.
- Lighthouse (mobile, production build): Performance 98, Accessibility 100,
  Best Practices 100, SEO 100. LCP 2.1 s, CLS 0.002, TBT 20 ms.
- Print stylesheet renders a readable 6-page A4 document.

---

## Decisions & open questions

Choices made while rebuilding, so they are easy to revisit:

1. **Single page, not a multi-page site.** The old site was one page; all sections are
   kept and the header deep-links to them. Splitting each service into its own page would
   add SEO surface, but also duplicate copy — say the word and I will add `/services/*`
   pages with unique text.
2. **"The firm" heading** replaces the old "About CA Mithun Sharma" H2. The paragraph is
   verbatim; only the heading changed for rhythm.
3. **Enquiry form** still composes a WhatsApp message (no server, no data stored). Because
   the requirement select now pre-fills from the service list, an "Accounting" option was
   added — the old list had no matching entry for that service.
4. **Office hours** say Monday–Saturday (the previous JSON-LD had `Mo-Sa` and the page
   said 10:00 am – 6:30 pm). The open/closed indicator uses Asia/Kolkata time.
5. **No testimonials, client counts, years of experience, team photos or fee claims** were
   added — none of that is verifiable from the old site, and ICAI guidelines restrict
   solicitation. All new copy is navigational or descriptive of existing facts.
6. **Content snapshot** of the old site is kept at `reference/current-site.html` for
   comparison. It is not part of the build.
