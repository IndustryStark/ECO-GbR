# Product photography

Drop a file here and that article shows a photo on the next build. Nothing else
to edit — no data file, no code.

## Naming — this is the only rule that matters

The filename **must** be the article's slug from `content/catalog.ts`:

```
public/products/aluschale-gastro-2kg.webp   → "Aluschale Gastro 2 kg"
public/products/pizzakarton-30cm.webp       → "Pizzakarton 30 cm, neutral"
public/products/28-black-acai.webp          → "28 BLACK Acai"
```

Get the slug wrong and the photo is silently ignored. Run this to catch it:

```bash
pnpm images:check
```

It lists articles still without a photo, and any file whose name matches no
article (almost always a typo).

## Format and size

| | |
|---|---|
| Format | `.webp` preferred (`.avif` > `.webp` > `.jpg` > `.png` if several exist) |
| Aspect | **4:3**, cropped — the card reserves that shape, so anything else gets cropped by the layout rather than by you |
| Size | **1200 × 900 px**. Larger is wasted; Next.js resizes down, never up |
| Weight | Aim under 150 KB |
| Background | Plain white or very light grey, consistent across every shot |

## The thing that actually goes wrong

**Inconsistent photos look worse than no photos.** A grid mixing phone snaps
with studio shots, three background colours and four angles reads as amateur —
and this site is selling reliability.

So: shoot a whole category in one session under one setup, or don't shoot that
category yet. Articles without a photo fall back to a generated tile that is
designed to look deliberate, so a half-filled category still looks intentional.
A half-filled category with *mismatched* photos does not.

Suggested order (see the README at the repo root for the reasoning):

1. **Packaging first** — Alu-Schalen, Menü-Boxen, Salat-Boxen, Pizzakartons,
   Becher. Here the form *is* the spec: a buyer needs to see how many
   compartments a tray has.
2. **Branded food** — use the manufacturer's pack shots (28 BLACK, Cola, Ajvar).
   Get written permission; brands normally grant it to resellers. Do not lift
   them from other wholesalers' sites.
3. **Commodity dry goods** — skip. A sack of flour on white tells nobody
   anything that "Weizenmehl Type 550 · 25 kg Sack" doesn't.
