# TransTrackr

**The law changes at the state line. You do not.**

**Live: [transtrackr.vercel.app](https://transtrackr.vercel.app)**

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

## The family

TransTrackr is one of a small family of tools from the same studio, built on one principle: your data is yours, and nothing sits between you and the facts you need.

| Project | What it does | Why it belongs here |
| --- | --- | --- |
| **[King Maki Lisk](https://github.com/makijurowski/KingMakiLisk)** | The hub. One page that links to everything and answers to nobody. | The front door. |
| **[Deception Pass](https://github.com/Glass-Finch/DeceptionPass)** | A local-first encrypted vault and know-your-rights cards. | The sibling. One hides what you carry, this one tells you where the ground is solid. |
| **[Starwoven](https://github.com/Glass-Finch/starwoven-site)** | Five AI oracles answer one question, a sixth weaves them together. | The studio's other wing, built for reflection instead of safety. |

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

**Glass Finch Development Studios** is our studio: one founder, no investors, and the work of whole teams shipped by one person.  
It makes proof that God exists and a way in for everyone, websites built around one person at a time, games, and tools for people who are being watched, controlled or erased.  
Every line is open source and free, so anyone can read exactly what it does: [github.com/Glass-Finch](https://github.com/Glass-Finch).

**Cerebral Magic** is the company we founded in 2026. It is the home of our healing, coaching and creative work: [CerebralMagic.co](https://cerebralmagic.co).

<!-- The same footer closes every README we have. -->
---

**Use it:** [Starwoven](https://starwoven.app) | [Deception Pass](https://deception-pass.vercel.app) | [TransTrackr](https://transtrackr.vercel.app) | [TranscribeMe](https://transcribe-me-site.vercel.app) | [Audio Queendom](https://fl-server-site.vercel.app) | [Trials of the Fairies](https://yugioh.shubadub.com)

**Read it:** [King Maki Lisk](https://maki-lisk.vercel.app) | [The Book of Maki](https://maki-lisk.vercel.app/#read) | [Short stories](https://maki-lisk.vercel.app/stories/) | [The Mother on Paper](https://maki-lisk.vercel.app/receipts/the-mother-on-paper.html) | [The Giving Ledger](https://maki-lisk.vercel.app/giving/) | [Letters from a Ghost](https://lettersfromaghost.com)

**Watch it:** [Hotel Deadland](https://maki-lisk.vercel.app/hotel-deadland/) | [YouTube](https://www.youtube.com/@MakiLisk77) | [TikTok](https://www.tiktok.com/@makijane0)

**Find us:** [LinkedIn](https://www.linkedin.com/in/makijurowski) | [Instagram](https://www.instagram.com/makimotherfuckinglisk) | [Reddit](https://www.reddit.com/user/Qthulu) | [makijurowski](https://github.com/makijurowski) | [Glass Finch](https://github.com/Glass-Finch)
