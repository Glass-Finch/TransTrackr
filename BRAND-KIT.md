# Brand Kit: TransTrackr

Part of the Glass Finch family. The house brand lives in the [King Maki Lisk hub](https://github.com/makijurowski/KingMakiLisk/blob/main/BRAND-KIT.md). This file is the skin for TransTrackr, and it wears the trans flag on purpose.

## Mood

Clear, civic, and unmistakably for trans people. Soft pink and sky blue, a warm light page, the pride stripe across the top. It is a map of hard facts, so the chrome stays friendly and the data stays sober. Nothing about the design should make a scared person feel the tool is scared too.

## Colour

From `src/App.module.css` and `src/App.tsx`, the canonical sources.

| Token | Hex | Role |
| --- | --- | --- |
| `--blue` | `#5bcefa` | trans flag blue, the primary brand accent |
| `--pink` | `#f5a9b8` | trans flag pink, the secondary accent and card shadow |
| `--ink` | `#1d1330` | text and borders |
| `--soft` | `#5a4d6b` | muted text |
| `--page` | `#fff8fb` | the warm background |
| `--card` | `#ffffff` | panels |

The pride stripe (`.flag`) runs the six-colour rainbow across the top. Keep it.

## The map legend (data colours, not decoration)

These carry meaning. Do not reuse them for anything else.

| Status | Hex | Means |
| --- | --- | --- |
| Protective | `#2f9fe0` | law is protective here |
| Mixed | `#f2b441` | mixed picture |
| Hostile | `#3a2a4d` | law is hostile here |
| Not reviewed | `#cfc9d6` | grey, not yet checked by a person |

The grey is as important as the other three. A state nobody has verified is grey, never guessed into a colour. That honesty is the brand.

## Type

System font stack. A fast, legible map beats a styled one. Load nothing extra.

## Don't

- Don't colour a state you have not verified. Grey means grey.
- Don't reuse the status colours for buttons or chrome. They mean something.
- Don't make the tool look nervous. Clear and calm, even about hostile law.
