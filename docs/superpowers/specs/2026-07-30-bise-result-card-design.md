# BISE Lahore Result Card — Pixel-Perfect A4 Page

**Date:** 2026-07-30
**Route:** `/result/[id]`
**Status:** Approved — geometry revised from measured pixels

## Goal

Reproduce the supplied BISE Lahore SSC result card as a dynamic, print-perfect A4 page.
Two variants exist and differ **only** by the SCAN TO VERIFY + QR block in the top-right
column.

Reference images: `docs/with QR Code.jpg.jpeg`, `docs/Without QR COde.jpg.jpeg` (1024x1536).

## Decisions

| Question | Decision |
|---|---|
| Graphics | All hand-authored SVG. Logo + signature are swappable placeholders (`src` prop falls back to SVG). |
| Data | Typed mock module `src/lib/result/data.ts`, single `getResultById(id)` seam. |
| QR variant | Record field `showQr`, overridable via `?qr=1` / `?qr=0`. |
| QR encoding | Real, scannable. `qrcode` package, rendered to SVG server-side. Zero client JS. |
| Barcode | Real Code128-B, hand-written encoder, no dependency. |
| Remarks | Always computed from `obtainedMarks` via a correct number-to-words converter. |
| Output | Print-perfect A4 only. No print button, no responsive down-scaling. |

## Canvas Model

Reference is 1024x1536 (aspect 0.667). A4 is 210x297mm = **794x1123px @96dpi** (0.707).
Horizontal proportions preserved exactly; vertical compresses ~5.7% to fill a real sheet.

```
scaleX = 794 / 1024  = 0.775391
scaleY = 1123 / 1536 = 0.731120
```

Card root is `width: 794px; height: 1123px; position: relative; overflow: hidden`.
Every region is absolutely positioned from the tables below. Chrome/Firefox map 1 CSS px
to 1/96in when printing, so the box lands on A4 exactly with `@page { size: A4; margin: 0 }`.

> **All coordinates below are final A4 px, measured from the reference by edge detection
> (`scratchpad/measure.mjs`), not estimated. Use them verbatim — do not re-scale.**

## Design Tokens

Sampled as the median of a flat patch in the reference, so they are the document's real
colours. Declared on `.result-sheet` in `src/app/result/[id]/result-card.css`.

| Token | Value | Used by |
|---|---|---|
| `--ink` | `#123c8f` | body text |
| `--ink-deep` | `#0a2156` | headings, table values |
| `--rail-top` / `--rail-bottom` | `#0d2c65` / `#1a3d80` | left rail gradient |
| `--navy` | `#0a3c8d` | marks + grade table headers, SCAN pill |
| `--pill` | `#163f85` | RESULT CARD pill |
| `--rule` | `#0a2156` | table borders |
| `--rule-tile` | `#24458b` | summary tile / identity box borders |
| `--frame-left` / `--frame-right` | `#014ec0` / `#3b51d4` | outer side bands |
| `--contact-bg` / `--security-bg` | `#033a8c` / `#021742` | the two footer bands |
| `--poly-1..4` | `#eef3fa` `#d8e3f0` `#c6d3e5` `#94abce` | background polygons |
| `--gold-hi` / `--gold` / `--gold-lo` | `#f0c96a` / `#d1a347` / `#a87418` | shield badge |
| `--sign-green` | `#2e8b3d` | "Digitally Signed" |
| `--font-doc` | Arial stack | everything |

Arial is deliberate — the reference is a Helvetica grotesque, not Inter.

## Geometry — final A4 px

### Frame & footer
| Element | x | y | w | h |
|---|---|---|---|---|
| Left band | 0 | 0 | 23.3 | 1123 | `--frame-left` |
| Right band | 770.7 | 0 | 23.3 | 1123 | `--frame-right` |
| Contact row | 0 | 1060.9 | 794 | 31.4 | `--contact-bg`, white text |
| Security bar | 0 | 1092.3 | 794 | 30.7 | `--security-bg`, white text |

Bands carry `BOARD OF INTERMEDIATE & SECONDARY EDUCATION LAHORE` repeated, white, 8.5px,
letter-spaced, `writing-mode: vertical-rl`. Left band additionally `rotate(180deg)`.

**The footer is a solid blue band with white text — not a white strip.**

### Left rail — a full-height navy panel
| Element | x | y | w | h |
|---|---|---|---|---|
| Navy panel | 31.0 | 4.0 | 116.3 | 500.5 |

Vertical gradient `--rail-top` → `--rail-bottom`, radius 3. **All rail text is white.**

| Content | y | size |
|---|---|---|
| Shield-crest logo | 22 | 92 x 90, centred |
| "Official" / "Result Card" | 126 | 13.5px / 800 / white |
| PASS hologram (circle) | 177 | dia 107, centred |
| "BISE" / "Lahore" / "2026" | 303 | 13.5px / 800 / white |
| Gold shield badge | 379 | 58 x 62, centred |
| "Secure" / "Verified" / "Authentic" | 442 | 10.5px / 800 / white |

The logo is a **shield-shaped crest** in white line art (curved board name, Urdu script,
wavy base lines) — not a circular seal.

### Header — centred on the page (x ≈ 400), block at x 150, w 500
| Element | y | h | type |
|---|---|---|---|
| BOARD OF INTERMEDIATE & | 21.9 | 20 | 22px / 900 / `--ink-deep` |
| SECONDARY EDUCATION | 48.8 | 20 | 22px / 900 |
| LAHORE | 70.7 | 32 | 42px / 900, letter-spacing 0.14em |
| RESULT CARD pill | 120 | 36 | x 221, w 360.5, radius 16, `--pill`, white 2px border; white 21px / 900, letter-spacing 0.22em, ★ each side |
| Exam title | 159.9 | 14 | 16px / 900 / `--ink-deep` |

### Candidate table
`x 172.9, y 181.7, w 421, h 314.4` — 11 rows @ **28.58**, label col **145.4**, value col
**275.6**, border `1.5px --rule`, text 13.5px, padding `0 8px`.

### Identity column — `x 604.8 → 766.9`
Flex column, `justify-content: flex-end`, so the no-QR variant collapses upward and both
variants keep a shared bottom edge.

| Element | x | y | w | h | radius |
|---|---|---|---|---|---|
| SCAN TO VERIFY pill | 618.7 | 65.8 | 132 | 23.4 | 4 |
| QR box | 628.1 | 95.8 | 114 | 100 | 6 |
| Photo | 611.4 | 204.7 | 149.6 | 166 | 8 |
| Registration No. box | 604.8 | 383.8 | 162.1 | 63.7 | 8 |
| Date of Issue box | 604.8 | 460.6 | 162.1 | 39 | 8 |

Boxes: white fill, `2px --rule-tile` border. QR renders square at 88px, centred.

### Marks table
`x 31.8, y 512.1, w 735.1, h 182.1`

Column widths (11, left→right, sum 735.1):
`44.6 | 175.6 | 58.2 | 61.6 | 58.5 | 43.4 | 58.2 | 61.6 | 57.8 | 57.8 | 57.8`

Header `--navy` / white: row 1 **16.8** tall, row 2 **12.8** (total 29.6). Then 9 data rows
@ **16.94**. Header type 10px / 700, data 12px. Subject name left-aligned (`0 5px`), all
else centred. Borders `1.5px --rule`.

Header spans: `SR. NO.` rowSpan 2 (two lines), `Subject` rowSpan 2, `Subject` colSpan 4
(Theory-I, Theory-II, Practical, Total), `Obtained Marks` colSpan 3 (Theory-I, Theory-II,
Total), `Grade` rowSpan 2, `Status` rowSpan 2.

### Summary tiles
`x 31.8, y 699.3, w 735.1, h 100.5` — 6 tiles, gap 4, each **119.2** wide.
White, `2px --rule-tile`, radius 6. Label 12.5px / 400 `--ink`; icon 27px `--ink`;
value 25px / 900 `--ink-deep`.

### Lower band
| Element | x | y | w | h |
|---|---|---|---|---|
| Remarks (2 lines, 13px / 700) | 31 | 816 | 522 | 30 |
| Guilloche rosette | centre 517 | centre 936 | r 85 | — |
| Grade scale table | 602.9 | 825.1 | 155.8 | 222.6 |
| HOW TO VERIFY header | 36.2 | 944.7 | 169.5 | 19.5 |
| HOW TO VERIFY body | 36.2 | 964.2 | 169.5 | 88.7 |
| Signature box | 211.9 | 944.7 | 224.8 | 108.2 |

Grade scale: header **31.8** tall (two lines each: `BOUNDRIES OF` / `SCORES`, `LETTERS` /
`GRADE`), then 10 rows @ **19.08**. Columns **92.6** / **63.2**. Header 10px, rows 10.5px / 800.

Guilloche: a **straight-line star-polygon web** (string-art look), ~13-fold symmetry, with a
small rosette at the centre — not a smooth curve. Stroke `--rule-soft`, ~0.45px, deterministic.

Signature box: signature mark, then `Digitally Signed` in **`--sign-green`** (10px),
`CONTROLLER OF EXAMINATIONS` and `BISE LAHORE` in `--ink` (11.5px).

## Data Model

See `src/lib/result/types.ts` — `ResultCard`, `SubjectRow`, `GradeBand`.
`getResultById(id)` returns `ResultCard | null`; the page calls `notFound()` on null.
Nothing else in the tree fetches or derives; the only computed string is the remarks line.

## Component Boundaries

```
src/app/result/[id]/page.tsx        RSC: awaits params/searchParams, generates QR SVG
src/app/result/[id]/result-card.css tokens, @page, print rules, screen backdrop

src/components/result-card/
  result-card.tsx  page-frame.tsx  poly-background.tsx  left-rail.tsx
  card-header.tsx  candidate-table.tsx  identity-panel.tsx  marks-table.tsx
  summary-tiles.tsx  remarks-note.tsx  grade-scale-table.tsx  verify-box.tsx
  signature-box.tsx  contact-footer.tsx
  graphics/  bise-logo · pass-hologram · shield-badge · guilloche · barcode ·
             qr-code · signature-mark · photo-frame · tile-icons
```

Each component receives only what it renders and positions itself from the table above.

## Print Behaviour

`@page { size: A4; margin: 0 }`, print-only overrides forcing `print-color-adjust: exact`
and a white backdrop. On screen the sheet sits centred on grey with a soft shadow.

## Known Fidelity Notes

1. Reference remarks read *"One Thousand Twenty Hundred and One Only"* for 1021 — malformed.
   We compute *"One Thousand and Twenty One Only"*.
2. Reference HOW TO VERIFY step 2 reads *"apply for verifiction"* (typo). We render
   *"verification"*. Both strings live in data, one edit from exact-match.
3. `BOUNDRIES` in the grade-scale header is the board's own spelling — reproduced verbatim.

## Verification

1. `npx tsc --noEmit` and `next build` clean.
2. Render `?qr=1` and `?qr=0` at 794x1123, screenshot, diff against the references.
3. Confirm printing yields a single A4 sheet, nothing clipped, no second page.
