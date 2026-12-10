# ECO Grosshandel — Website

Showcase website for **ECO GbR**, a gastronomy wholesaler in Herrenberg,
Baden-Württemberg. Presents the company and its full range. There is no shop,
no cart and no checkout by design — the site's job is to make ECO look like the
most reliable supplier in the region and to drive a phone call, a WhatsApp
message or a contact form submission.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` | Production build |
| `pnpm typecheck` | `tsc --noEmit`, strict |
| `pnpm lint` | ESLint, zero warnings allowed |
| `pnpm test` | Vitest unit tests |
| `pnpm e2e` | Playwright e2e + axe accessibility |

> Do not run `pnpm dev` and `pnpm e2e` at the same time — they share `.next`
> and will corrupt each other's build output.

---

## Brand

The company has a real logo — the red `ECO` inside a broken ellipse — but the
old website never used it as the basis of anything. That site read the name as
*ecological* and dressed the whole thing in olive green, on a catalogue of
aluminium trays, cling film and carrier bags. The green promised something the
products do not deliver, and it fought the company's own red mark.

This identity keeps the mark, adopts its red as the system colour, and
re-anchors the positioning on **supply reliability**:

> **„Ein Lieferant für Ihren ganzen Betrieb."**
> One supplier for your entire operation.

- **Mark** — the company's own logo (`components/brand/EcoLogo.tsx`),
  vector-traced from the artwork the owners supplied and verified at 99.0%
  pixel overlap against the original. Reproduced, not redesigned.
- **Lockup** — mark · hairline rule · `GROSSHANDEL`. The descriptor is the only
  part we added: the logo says who, not what.
- **Type** — Archivo for headings and all labels, Schibsted Grotesk for body.
  Both self-hosted via `next/font`; no request ever leaves for Google.

*Trade-off:* the positioning deliberately drops any sustainability claim. If ECO
later markets compostable lines, that becomes a sub-brand — it does not reclaim
the master brand.

---

## Design system

**Aesthetic:** cold-store industrial glass. A warehouse at 6am — navy structure,
crisp white light, red as the single safety signal.

### Colour

Tokens live in `app/globals.css`. Three jobs, no overlap: white is space, navy is
structure and type, red is the mark and primary actions only — kept rare so it
stays loud.

The red is the company's own, sampled from their logo artwork: **#F53638**. But
one red cannot do every job, so there are four tokens and each exists because
the others measurably fail:

| Token | Value | Job | Why it exists |
|---|---|---|---|
| `--logo-red` | `#F53638` | The logo, and nothing else | The true brand red — but only 3.84:1 on white, so it cannot legally carry text. WCAG 1.4.3 exempts logotypes. |
| `--brand` | `#D42630` / `#FF5057` | Red text and icons | Same hue, deepened to 5.10:1 on white so it can be read |
| `--brand-on-ink` | `#FF5057` | Red on navy | `#D42630` on navy is only 2.9:1 |
| `--brand-solid` | `#D42630` | Filled red **behind white text** | `#FF5057` behind white is only 3.21:1 |

`tests/contrast.test.ts` asserts all of this, *including* the negative cases —
it fails if someone points `--brand` at the logo red, or collapses the tokens
back into one.

### Glass

Frosted white on a white page is invisible: `backdrop-filter` needs something
behind it. So there are two surface modes:

- **Light Glass** — white at 62% over an `AuroraField` (large, heavily blurred
  red and navy radial fields). The blobs are what the blur has to chew on.
- **Ink Glass** — navy at 42% over navy-900. Header, hero, stats, CTA, footer.

Every panel is the same four layers: hairline border → inset top highlight →
ambient shadow → noise overlay (kills gradient banding).

Rules that keep it from falling apart — these are the hard part, not the blur:

- **Budget:** ~6 glass surfaces per viewport. Never animate `backdrop-filter`.
- **Fallbacks:** `@supports not (backdrop-filter)` → opaque panels.
- **`prefers-reduced-transparency`** → glass becomes solid.
- **`prefers-reduced-motion`** → aurora and marquee stop; reveals show instantly.
- **Every page opens with an ink band.** The header is permanently ink glass, so
  the top of every route must be dark for it to sit on. `PageHero` enforces this.

### Base styles must stay in `@layer base`

Unlayered CSS outranks every Tailwind layer. An unlayered `h1 { color: ... }`
silently beats `text-white` on the element — which is exactly what happened the
first time and made the hero headline nearly invisible.

---

## Architecture

Next.js App Router · TypeScript strict · Tailwind v4 · next-intl · Vitest ·
Playwright. No database: the catalogue is static typed data, generated from the
product image filenames (see below).

```
app/[locale]/          routes; localised pathnames
components/
  brand/               EcoLogo (traced company mark) · Logo lockup
  glass/               GlassPanel · AuroraField · Reveal
  layout/              header · footer · nav · locale switcher
  sections/            page sections
  catalog/             category & product cards, 22 glyphs
content/
  company.ts           SINGLE source of truth for all company details
  catalog.ts           GENERATED — 758 articles, 22 categories
  i18n/{de,tr,en}.ts   messages
lib/  paths · seo · result · mail · color · cn
```

**`content/company.ts` is the single source of truth.** The old site retyped the
address and phone on every page and they had already drifted — the About page
said "Eco GmbH" while the Impressum said "Eco GbR". Footer, contact page,
Impressum, metadata and JSON-LD all read from this one file.

### i18n

German is the primary market and lives at the root; Turkish and English are
prefixed, with translated path segments:

| | German | Turkish | English |
|---|---|---|---|
| Range | `/sortiment` | `/tr/urunler` | `/en/products` |
| About | `/ueber-uns` | `/tr/hakkimizda` | `/en/about` |

`localeDetection` is **off**: a German visitor whose browser is set to English
must still land on the German site. Switching language keeps you on the same
page (`/tr/urunler/kaese` → `/en/products/kaese`), via `lib/paths.ts`.

`tr` and `en` are typed against `typeof de`, so a missing key is a compile error
rather than a silent runtime fallback.

Routing avoids next-intl's typed `Link` for cross-locale dynamic routes: the
documented pattern for that needs `@ts-expect-error`, which `CLAUDE.md` forbids.
`lib/paths.ts` does the substitution instead — fully typed and unit-tested.

### The contact form fails loudly

No mail provider is configured. `lib/mail.ts` therefore returns a typed
`not-configured` error rather than resolving successfully, the failure is logged,
and the UI shows the error plus phone / WhatsApp / email fallbacks. A form that
silently swallows enquiries is worse than one that admits it cannot send — the
customer would think they had made contact and never hear back.

To enable delivery: set `CONTACT_MAIL_PROVIDER` and credentials (see
`.env.example`) and implement the adapter branch in `lib/mail.ts`.

### No cookie banner

There are no analytics, no ad cookies and no third-party embeds, so there is
nothing to consent to. Fonts are self-hosted. This is a genuine improvement over
the old site, which opened with a full consent wall.

---

## Catalogue

`content/catalog.ts` is **generated** — do not hand-edit it:

```bash
python3 scripts/build-catalog.py
```

It reads the filenames in `public/products/` (which came out of the real shop)
and derives the article name, pack size and category for each, then writes both
`content/catalog.ts` and `CATALOG-REVIEW.md`. Currently **758 articles across 22
categories**. Deposit lines, Pfand credit notes, delivery charges, `-kopie`
duplicates and two internal notes containing selling prices are deliberately
excluded — there is an e2e test asserting they never reappear.

Article and category counts are derived from this file (`company.stats`) and
interpolated into the copy, so the numbers cannot drift out of sync with the
data again.

## Images

A grid of empty boxes would make the catalogue look broken. `ProductPlaceholder` generates a tile per article instead: the
category glyph on a tinted field, with the tint picked deterministically from
the slug so the same article always looks the same and a row has visible
variety. Tints come from the brand palette — a random-hue placeholder would
wreck the colour system.

Photos are resolved **by filename**, so adding one is a drag-and-drop:

```
public/products/<article-slug>.webp     → shows on that article's card and page
public/categories/<category-slug>.webp  → category header image
public/gallery/01-lager.webp            → gallery page (sorted by filename)
public/gallery/01-lager.alt.txt         → optional alt text for that image
```

No data file to edit and no code change — `lib/media.ts` indexes the folders at
build time. Get a slug wrong and the file is silently ignored, so check with:

```bash
pnpm images:check
```

which reports coverage, groups the missing ones by category, and flags any file
whose name matches no article.

Each folder has a `README.md` with the naming rules, dimensions and a shot list.
Short version: **the gallery matters more than the products** — this site sells
reliability, and a full warehouse is evidence in a way a photographed foil tray
is not. And **inconsistent photos are worse than none**: shoot a whole category
in one session or leave it on placeholders, which are designed to look
deliberate.

---

## Before this goes live

These need the owners, not the developer:

0. **The product photos in `public/products/` cannot be published.**
   `scripts/fetch_images.ts` pulled them from Google Images and
   `scripts/fetch_images_chrome.mjs` from Bing, so they are other companies'
   copyrighted photographs — and mostly low-resolution search thumbnails
   (474×1820 and similar) rather than usable product shots. Publishing them
   commercially is infringement, with real Abmahnung exposure in Germany.
   The article list itself is fine; names and pack sizes are factual data.
   See the top of `CATALOG-REVIEW.md` for the options.

1. **Supply a valid USt-IdNr.** The published value `DE 774221850121835` is not a
   valid German VAT ID: the format is `DE` + exactly 9 digits, and this has 15 —
   it looks like a Steuernummer in the wrong field. It is printed anyway, because
   it is what the owners publish today, but `lib/legal.ts` checks the format and
   the development-only notice on the legal pages keeps saying so. Have the tax
   adviser confirm or replace it.
2. **Have the legal texts reviewed.** They are the company's own wording, not
   legal advice — see "Where the legal texts come from" below.
4. **Photography** for the gallery and product tiles.
5. **Founding year**, if it should appear in the stats band. It is not published
   anywhere, so it was left out rather than invented. Add it to
   `company.stats.foundedYear`.
6. **Delivery promises.** Every claim on the site restates something the previous
   site already said ("tägliche Lieferung", "pünktliches Liefern"). No order
   cut-off time, delivery day or minimum order value has been invented. Supply
   the real numbers and they can be added.
7. **Check the generated article names.** `content/catalog.ts` is now generated
   from the image filenames by `scripts/build-catalog.py` — 758 articles across
   22 categories. Names, pack sizes and categories are inferred by rule, so some
   will be slightly off. `CATALOG-REVIEW.md` lists what to look at. Corrections
   go in the script (`UMLAUT_WORDS` / `RULES`), not in the generated file.
8. **Send the logo's original vector** (AI / EPS / SVG). `components/brand/
   logo-path.ts` is traced from the PNG in `brand/eco-logo.png` and matches it
   at 99.0%, which is good enough to ship — but the real vector is better, and
   swapping it in is a one-file change.

While `NODE_ENV !== 'production'`, item 1 renders as a visible notice on the
legal pages so it cannot be forgotten.

### Where the legal texts come from

The Impressum and the Datenschutzerklärung are the company's own, copied from
`eco-grosshandel.de` (retrieved 2 September 2026) rather than redrafted. Four
deliberate departures from the live wording, each of which would otherwise ship
something stale or untrue:

- **TMG → DDG.** The live text cites `§ 5 TMG` and `§§ 7–10 TMG`. The TMG was
  replaced by the Digitale-Dienste-Gesetz in May 2024, so the citations point at
  a repealed statute. Same disclosure, current section numbers.
- **No EU ODR platform clause.** The Commission's Online Dispute Resolution
  platform was shut down in 2025, so pointing customers at it sends them
  nowhere. Note that the live Impressum has no Streitschlichtung section at
  all: the one sentence under that heading here is newly written, not carried
  over, and at ten employees § 36 VSBG does not require it. It is kept because
  it is harmless and standard — remove it if the lawyer prefers.
- **Newsletter and Vertragsabwicklung clauses dropped.** The live policy
  describes a newsletter and a WooCommerce shop. This site has neither. A
  privacy policy that over-declares is as wrong as one that under-declares.
- **The cookie section became a no-cookie statement.** The live site runs a
  consent banner for its shop. This site sets no cookies at all — `localeCookie`
  is off in `i18n/routing.ts`, because next-intl otherwise writes `NEXT_LOCALE`
  even with locale detection disabled. `e2e/legal.spec.ts` asserts an empty
  cookie jar on every page and after a language switch, so the claim in the
  policy stays a tested one.

The legal form is settled: the live Impressum registers **Eco GbR**, represented
by Temel Kucukkaya and Erhan Citil. The old About page's "Eco GmbH" was the
error, not the Impressum.

One thing the new site fixes outright: on `eco-grosshandel.de` the Impressum
exists but nothing links to it. Under § 5 DDG that is the violation, not the
missing page. Here it is in the footer of every page, and a test says so.

Separately: the current WordPress site runs on **PHP 7.4, which is end-of-life**
and no longer receives security patches. That is worth addressing regardless of
what happens with this rebuild.
