# The Glaze Keeper's Second Firing

[![2,592 plates](https://img.shields.io/badge/plates-2%2C592-d9a441)](#the-scale)
[![36,288 proven differences](https://img.shields.io/badge/proven%20differences-36%2C288-d9a441)](#the-scale)
[![140 named kinds](https://img.shields.io/badge/named%20kinds-140-d9a441)](#the-vocabulary)

A spot-the-difference hunt in a workshop that never cooled. Two glaze-fired
plates stand side by side, each carrying 14 slips: a moved motif, a mark that
changed, a count that differs, a form or shade or glaze that is not what it
was. Find them with the mouse, spend the UV lamp and the loupe on the hard
ones, keep your streak alive, and decide each find between BANK and CARRY.

## The hunt

- **Click a slip** on the ALTERED plate: a gold ring and a numbered badge mark
  it, the log names it, and the streak grows (x2 from three in a row).
- **BANK** puts the pot in the bank now; **CARRY** keeps it at risk for more.
- **A wrong tap** costs exactly 5 seconds and breaks the streak; the miss
  loses the whole pot, exactly as the footer says.
- **A blind tap** is a guess: the footer states its expected value as a number
  (negative at every streak: -4.6 at none, -13.7 at x3) and the scoring code
  computes the same number.
- **H** spends a UV lamp charge: +10 seconds and a dashed ring on one slip you
  have not found. **Z** toggles the 2.2x loupe.
- **A rival** hunts the same plate: the rival pill names it and counts down to
  its next theft; when it strikes, it takes a slip and the log strikes the
  entry through.

## The scale

- 2,592 plates: 24 plates to a firing, 108 firings.
- 14 slips on every plate: 36,288 proven differences.
- Every plate has a seed of its own, and `node validate.ts` (in `game/`)
  rebuilds all of them and prints `AUDIT OK` with these counts, failing on a
  duplicate plate or a short one.

## The vocabulary

140 named kinds in six families: motif (23), mark (23), count (16), form (21),
shade (26), glaze (31). The codex screen lists every one.

## Play it

```
node serve.ts        # serves game/ at http://localhost:8080
```

`game/index.html` is the page; it loads only files under `game/`, with no
network request and no build step.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's `buildDossier`.

## Layout

- `game/src/core/` the canvas shim, maths, the seeded random
- `game/src/kinds/` the 140 kinds, one small file each, registered in `catalog.js`
- `game/src/scene/` the workshop: layout, furniture, vessels, shelves, spots, the plate builder
- `game/src/records/` the scale records, the plate catalogue and the audit
- `game/src/state/` the run, scoring, input, log, rival, audio, actions
- `game/src/screens/` cover, hunt, codex, atlas, overlay
- `game/src/ui/` the theme, shapes, text, markers, timer, rival pill, bank/carry, log, tools, panels
- `game/tools/` the screenshot page; `tools/` the Chrome capture scripts

## License

MIT (see `LICENSE`).
