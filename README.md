# TransTrackr

A map of the United States that shows, state by state, what the law currently does to transgender people: care for
minors, shield laws, identity documents, bathrooms and sports. All 50 states and DC are covered.

It is a Glass Finch build, and a sibling of Deception Pass. No accounts, no tracking, no server: the whole thing is a
static page and one data file.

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
