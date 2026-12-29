# TransTrackr

**The law changes at the state line. You do not.**

**Live: [transtrackr.vercel.app](https://transtrackr.vercel.app)**

<p align="center">
  <a href="https://transtrackr.vercel.app"><img src="docs/site/transtrackr.webp" alt="TransTrackr: a map of the United States colored by where the law stands" width="640"></a>
</p>

In one state your prescription is ordinary medicine. An hour down the road, the doctor who wrote it could be charged. TransTrackr puts all 50 states and DC on one map and tells you three things about each: what is in effect, where that came from, and how old the information is.

It covers care for minors, shield laws, identity documents, bathrooms and sports. It has no accounts, no tracking and no server. It is one page and one data file, and it never pretends an old fact is a current one.

A Glass Finch build, and a sibling of Deception Pass.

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

## House docs

Before you touch anything: [CONTRIBUTING.md](CONTRIBUTING.md) for how to help (the single most useful thing is checking one state against its source), [CODE-STYLE.md](CODE-STYLE.md) for conventions and the one rule that matters here (never dress an old fact up as current), [BRAND-KIT.md](BRAND-KIT.md) for the look, and [STYLE-GUIDE.md](STYLE-GUIDE.md) for how the words stay plain and grave.

## Licence

See [LICENSE](LICENSE).

## Who makes this

We are **Maki Lisk** (King Maki Lisk), a software and data engineer who came up through Apprenti at Microsoft and went on to Northwestern Mutual. We are also an author, an artist, a mother of eight, and a write-in candidate for president. We design and direct everything in this repository.

Glass Finch Development Studios and Cerebral Magic are ours too. Who we are, and how everything we build fits together, is told once, on [the King Maki Lisk README](https://github.com/makijurowski/KingMakiLisk#the-family).

<!-- The same footer closes every README we have. -->
---

**Use it.** Tap a picture to see it full size, or a name to open the site.

<table>
  <tr>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/starwoven.webp"><img src="https://maki-lisk.vercel.app/img/sites/starwoven.webp" alt="Starwoven, a picture of the site" width="220"></a><br><a href="https://starwoven.app"><strong>Starwoven</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/deception-pass.webp"><img src="https://maki-lisk.vercel.app/img/sites/deception-pass.webp" alt="Deception Pass, a picture of the site" width="220"></a><br><a href="https://deception-pass.vercel.app"><strong>Deception Pass</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/transtrackr.webp"><img src="https://maki-lisk.vercel.app/img/sites/transtrackr.webp" alt="TransTrackr, a picture of the site" width="220"></a><br><a href="https://transtrackr.vercel.app"><strong>TransTrackr</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/transcribe-me.webp"><img src="https://maki-lisk.vercel.app/img/sites/transcribe-me.webp" alt="TranscribeMe, a picture of the site" width="220"></a><br><a href="https://transcribe-me-site.vercel.app"><strong>TranscribeMe</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/audio-queendom.webp"><img src="https://maki-lisk.vercel.app/img/sites/audio-queendom.webp" alt="Audio Queendom, a picture of the site" width="220"></a><br><a href="https://fl-server-site.vercel.app"><strong>Audio Queendom</strong></a></td>
    <td align="center"><a href="https://maki-lisk.vercel.app/img/sites/trials-of-the-fairies.webp"><img src="https://maki-lisk.vercel.app/img/sites/trials-of-the-fairies.webp" alt="Trials of the Fairies, a picture of the site" width="220"></a><br><a href="https://yugioh.shubadub.com"><strong>Trials of the Fairies</strong></a></td>
  </tr>
</table>

**Read it:** [King Maki Lisk](https://maki-lisk.vercel.app) | [The Book of Maki](https://maki-lisk.vercel.app/#read) | [Short stories](https://maki-lisk.vercel.app/stories/) | [The Mother on Paper](https://maki-lisk.vercel.app/receipts/the-mother-on-paper.html) | [The Giving Ledger](https://maki-lisk.vercel.app/giving/) | [Letters from a Ghost](https://lettersfromaghost.com)

**Watch it:** [Hotel Deadland](https://maki-lisk.vercel.app/hotel-deadland/) | [YouTube](https://www.youtube.com/@MakiLisk77) | [TikTok](https://www.tiktok.com/@makijane0)

**Find us:** [LinkedIn](https://www.linkedin.com/in/makijurowski) | [Instagram](https://www.instagram.com/makimotherfuckinglisk) | [Reddit](https://www.reddit.com/user/Qthulu) | [makijurowski](https://github.com/makijurowski) | [Glass Finch](https://github.com/Glass-Finch)
