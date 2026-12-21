# TransTrackr

A map of the United States that shows, state by state, what the law currently does to transgender people: care for
minors, shield laws, identity documents, bathrooms and sports. All 50 states and DC are covered.

It is a Glass Finch build, and a sibling of Deception Pass. No accounts, no tracking, no server: the whole thing is a
static page and one data file.

## Who this is for

- **Sky, driving across four states.** They need to know what the law is in each state they pass through, and how old that information is.
- **A parent deciding whether to move.** They need to see, in one place, where their kid's care is banned and where it is protected.
- **A trans person renewing a licence.** They need to know what their state does with the marker before they stand in the line.
- **An organizer or a reporter.** They need a dated, sourced starting point that says what has not been checked.

## Why contribute

The December 2026 data was read by machine and has not been checked by a person. That is the single most useful thing anyone can do here: open a source page, compare it to one state, and confirm or correct it. No code needed. Beyond that:

- **People who live in a state.** You know when the map is wrong before any dataset does.
- **Lawyers and policy people.** Several fields could not be refreshed because the sources did not name the states. They are listed in [SOURCES.md](SOURCES.md).
- **Builders.** A route view across several states, and a "last checked by a human" date per state.

## The bigger picture

Laws about trans people now change faster than most people can follow, and being wrong about them at a state line can cost someone their medication or their freedom. A map that shows its sources and admits its own age is worth more than a confident one. This is the same idea as its sibling, [Deception Pass](https://github.com/Glass-Finch/DeceptionPass): no accounts, no tracking, and nothing between a person and the facts they need to stay safe.

## What it shows

- **The map.** Each state is coloured negative, mixed or positive. The rule for the colour is written down in
  [SOURCES.md](SOURCES.md), so nobody has to trust a vibe.
- **The panel.** Tap a state to read what is in effect there, field by field.
- **How old the facts are.** Every state carries the date its data was last refreshed. Fields that could not be
  refreshed are shown as old, with their old date, and are never dressed up as current.

## Where the data comes from

The Movement Advancement Project's equality maps. The full list of pages read, the date they were read, and the
fields that could not be refreshed are in [SOURCES.md](SOURCES.md).

**Read this before relying on it.** The December 2026 refresh was read by machine and has not yet been checked by a
person. It is a starting point for your own check, and it is not legal advice.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # type check and production build into dist/
npm run lint
```

## Refresh the data

The lists of states live at the top of `scripts/refresh-data.mjs`. Edit them from the source pages, then:

```bash
node scripts/refresh-data.mjs   # rewrites src/data/states-data.json
```

Update the dates and the notes in `SOURCES.md` in the same commit.

## Layout

| Path | What it is |
| --- | --- |
| `src/App.tsx` | The map, the panel and the colour rule |
| `src/data/states-data.json` | One record per state, built by the refresh script |
| `scripts/refresh-data.mjs` | Rebuilds the data file |
| `SOURCES.md` | Sources, dates, and what has not been checked |

Built with React, TypeScript, Vite and Leaflet.

## Branches

`main` is the first version. `staleness-and-detail` holds the 51-jurisdiction refresh, the dated fields and the panel
fixes, and is what the live site is built from until it is merged.

## Licence

See [LICENSE](LICENSE).
