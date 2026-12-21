# Code Style: how the code is allowed to look

The Glass Finch house conventions are canonical in the [King Maki Lisk hub](https://github.com/makijurowski/KingMakiLisk/blob/main/CODE-STYLE.md). TransTrackr keeps them all and adds one rule that outranks every other.

## The rule that outranks everything

**Never present an old fact as current, and never colour a state you have not verified.** The whole value of this tool is that it is honest about its own age. Every state record carries the date it was refreshed. A field that could not be refreshed is shown as old, with its old date. A state no person has checked is grey. If you write code that hides a staleness date, fills a grey state with a guessed colour, or rounds "we are not sure" up to "it is fine," you have broken the one thing this tool is for. There is no feature worth that.

## Data flow

- State records live in `src/data/states-data.json`, built by `scripts/refresh-data.mjs`. Do not hand-edit the JSON; edit the lists at the top of the script and rerun it.
- Update the dates and notes in `SOURCES.md` in the same commit as any data change. Data without a dated source does not ship.
- The colour rule lives in `src/App.tsx` and is documented in `SOURCES.md` so nobody has to trust a vibe.

## The house rules

- **No tech debt.** Finish the feature. No `TODO` graveyards.
- **No dead code**, no bloat.
- `camelCase` / `PascalCase` / `SCREAMING_SNAKE_CASE`. No `any`, use `unknown`. Early returns.
- Comments explain _why_. The colour rule and the staleness logic deserve comments; obvious code does not.

## Build and checks

```bash
npm run dev        # local dev server
npm run build      # tsc -b and a production build into dist/
npm run lint
```

`npm run build` runs the TypeScript project build first, so a type error fails the build. Keep it green.

## Git

- **Never commit without being asked.** Branch, PR, a human merges.
- Data and its source move in the same commit. Always.

## The look

Follows [BRAND-KIT.md](BRAND-KIT.md): the trans-flag palette, the map status colours (which carry meaning and are not for decoration), the pride stripe, system fonts, mobile first. The grey "not reviewed" state is a feature; keep it visible.
