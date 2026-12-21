# Contributing to TransTrackr

This is a map of laws that decide whether people are safe where they stand, and the current data was read by a machine and has not been checked by a person. That is where you come in.

## The single most useful thing you can do

**Check one state against its source.** Open a Movement Advancement Project page (listed in [SOURCES.md](SOURCES.md)), pick one state, and compare it field by field to what the map shows. Confirm it or correct it. No code needed. This is worth more than any feature, because a wrong fact here can cost someone their medication or their freedom, and right now every December 2026 fact is unverified.

## Other ways to help

- **People who live in a state.** You know when the map is wrong before any dataset does. Tell us, with a source.
- **Lawyers and policy people.** Several fields could not be refreshed because the sources did not name the states. They are listed in [SOURCES.md](SOURCES.md). Help close them.
- **Builders.** A route view across several states, and a "last checked by a human" date per state, are both open and both valuable.

## How to contribute

1. Fork, branch off `main`, keep it focused.
2. If you are changing data, edit the lists at the top of `scripts/refresh-data.mjs`, rerun it to rebuild `src/data/states-data.json`, and update the dates and notes in `SOURCES.md` **in the same commit**. Data without a dated source does not ship.
3. Match the style: [CODE-STYLE.md](CODE-STYLE.md), [STYLE-GUIDE.md](STYLE-GUIDE.md), [BRAND-KIT.md](BRAND-KIT.md).
4. Run `npm run build` and `npm run lint`.
5. Open a pull request that says what changed, and cite your source for every fact. Wait for a human.

## The rule you cannot break

Never make the map more confident than the sources allow. A state nobody has checked stays grey. A fact that could not be refreshed stays dated and old. If your change hides how old or how sure the data is, it will not be merged, however pretty it looks. See [CODE-STYLE.md](CODE-STYLE.md).

## Be a person about it

People's safety is the stakes. Assume good faith, cite your sources, take the correction. This is not a place to be clever at anyone's expense.

## Licence

**MIT.** Your contribution ships under MIT. By opening a pull request you confirm the code and the sourced data are yours to give.
