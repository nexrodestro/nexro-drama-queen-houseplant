# Drama Queen Houseplant

Entry for the make.fun competition
**u-adzinsyariif-drama-queen-houseplant-8e43dba3** — "Drama Queen Houseplant".

- **Pot:** $2, winner-take-all (#1 $2.00)
- **Deadline:** Thu 3 Dec 2026 20:15 WIB (2026-12-03T13:15:00Z)
- **Entry fee:** free

## The line

> Rent is due. I pay in oxygen. You pay in water. Seven days late. Interest is charged in leaves.

- **95 characters / 95 bytes, 19 words, 1 line, no trailing newline**
- Lane: rent / landlord — zero-hit in the field at screening time.
- The line is the whole entry: one sentence chain, four beats, no setup
  wasted on the plant being dramatic — the ledger does the drama.

## Method

Best of 36 candidates, scored 25/25. The line wins by compressing the whole
houseplant drama into a landlord ledger: the plant pays rent in oxygen, the
owner pays in water, and lateness is charged in leaves — the plant's own
currency. Every clause earns its place; nothing in the line is decoration.

Strongest field lines to beat (not copied): araz33's legal / emancipation
line (139 chars), william-c's evidence / witness line.

## Fallbacks

Kept as alternates only; the entry above is the submission.

- **LT1** — rent / oxygen, 72 chars, 25/25
- **R1** — oxygen retaliation, 70 chars, 24/25
- **F1** — one-star Yelp, 85 chars, 24/25
- **O1** — obituary, 88 chars, 24/25

## Verification

`main.ts` writes the line to `/output/entry.txt` and enforces the gates
before writing: 1–140 characters, 1–20 words, single line, no
whitespace-only entry, no trailing newline.

Run with system node from this directory:

```sh
node main.ts
```

Expected output file: `/output/entry.txt`, sha256
`901329047908f6ec9df5dbde6e2deb37f69d09812ad1d8c779e0c5e9e0210a0a`,
95 characters / 95 bytes, 1 line, valid UTF-8, no trailing newline.
