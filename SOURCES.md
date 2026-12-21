# Where the data comes from

## Refresh of 20 December 2026

Run `node scripts/refresh-data.mjs` to rebuild the data file from the lists in that script.

All 50 states and DC now carry a `current` block. It was filled from the Movement Advancement Project's equality
maps (mapresearch.org/equality-maps), whose pages said "data as of" 19 or 20 December 2026.

Read from these MAP maps:
- Bans on best practice medical care for transgender youth
- Transgender healthcare shield laws
- Identity document laws and policies (X marker on licences and birth certificates only)
- Bans on transgender people using bathrooms and facilities (K-12 list only)
- Bans on transgender youth participation in sports

**How it was read:** by machine (Claude fetching each page and listing the states it names), on 21 December 2026.
**It has not been checked by a person.** Before anyone relies on it, someone should open each MAP page and compare.

**Not refreshed, because the pages did not name the states for each category:** felony penalties for providing care,
how licences and birth certificates can be changed (only the X marker was named), employment and housing protection,
bathroom bans beyond K-12, hate crime law, panic defence, forced outing. Those fields stay empty for the 46 new states
and stay at their June 2025 values, shown as old, for California, Texas, New York, Florida and Washington.

## How the map colour is decided

- **Negative:** a ban on care for minors is in effect and there is a K-12 bathroom ban or a sports ban in state law;
  or both a bathroom ban and a sports ban are in state law.
- **Positive:** a shield law or order, no care ban, no bathroom ban, and no sports ban in effect.
- **Mixed:** everything else.

A ban blocked by a court, or set by agency policy rather than law, does not count as "in effect" for the colour. It is
still shown in the detail. This rule is simple on purpose and will be wrong at the edges; the detail is what to read.

## Credit

Movement Advancement Project. Equality Maps. https://www.mapresearch.org/equality-maps. Check their terms before
republishing their data beyond this tracker.
