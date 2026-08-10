# Logo — the AS weave

The chosen mark (exploration **4a**). Two letterforms drawn as monoline strokes that
overlap: the **A in purple** passes behind the **S in green**, with a gap punched where
they cross so the S reads as passing in front.

## Files

| File | Use |
|---|---|
| `as-monogram.svg` | Light backgrounds — header, footer, OG card. |
| `as-monogram-dark.svg` | Dark theme. Same geometry, lifted stops so the falloff survives `#131019`. |
| `as-monogram-favicon.svg` | Favicon and any use under ~24px. Heavier stroke, wider gap. |

Drop-in replacements for the rainbow monogram. Swap by `prefers-color-scheme` /
`[data-theme]`, the same way the rest of the theming works.

## How it is built

- **viewBox** `-0.5 5.5 58 58` (favicon `-1.5 4.5 60 60`). Square and optically centred on the
  ink rather than on the drawing origin — the paths below are in the original 64-unit space.
- **Stroke** 6.5 at display sizes, **9 at favicon size**, round caps and joins throughout.
- **The weave gap is a mask, not a coloured circle.** A black circle at
  `(30.67, 44) r=5.5` in a mask punches a real transparent hole through the A. This is
  why the mark works on any background — never reintroduce a background-coloured circle,
  it will show as a pale blob the moment the backdrop changes.
- **The A is masked, the S is not.** That ordering is the whole illusion. Reversing it
  puts the A in front.

## Colour — the light comes from the join

Both letters are filled with a **radial gradient centred on the crossing point**
(`gradientUnits="userSpaceOnUse" cx="31" cy="44" r="44"`), so each stroke is brightest
where the letters meet and falls into shadow at its far ends.

| | Light theme | Dark theme |
|---|---|---|
| Green (S) | `#9BE0BE → #5FB68E → #2E7256` | `#B6EBD1 → #6FC79C → #3D8A69` |
| Purple (A) | `#A38FEA → #6B54C4 → #3E2E84` | `#BCADF4 → #8570DB → #59489F` |

Stops sit at `0 / 0.32 / 1`. **Both gradients must share the same centre** — if they
drift apart the two letters stop looking lit by the same source.

This purple is deeper than `--lav-deep` and this green lighter than `--accent`. That is
deliberate: the mark needs internal contrast the UI tokens do not have. Do not swap the
gradient stops for the UI tokens.

## Geometry

```
A leg   M5 57 L20 12 L35 57
A bar   M12.5 34 L27.5 34
S       M49 20 C49 11 37 9 33 16 C29 23 36 28 42 31 C50 34 52 44 42 44 L24 44
gap     circle (30.67, 44) r 5.5   — r 6.5 on the favinstance
```

The S's horizontal tail is what crosses the A's leg. It has to run to `x=24` — far
enough past the leg (at `x≈30.7`) that the crossing is unambiguous. Shortening the tail
was what made an earlier draft look like a severed leg.

## Lockup and spacing

- **Header / footer:** mark at 26–28px, 10px gap, then "Adi Sabag" at 700, `-.01em`.
- **Clear space:** a quarter of the mark's height on all sides. Nothing intrudes.
- **Minimum size:** 16px using the favicon file. Below that use no mark.

## Don'ts

- No container. The mark is the strokes — no pill, no rounded square, no fill behind it.
- No solid-colour single-hue version; the two colours and the crossing are the mark.
- Do not scale the stroke weight linearly with size — the favicon file already carries
  the optical correction.
- Do not animate the weave.

## What it replaces

The rainbow "AS" tile, and `--grad-logo` with it. That token can be deleted once the
mark is swapped in — it has no other consumer. See `DECISIONS.md` §8.1.
