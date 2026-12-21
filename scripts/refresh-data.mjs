// Rebuilds src/data/states-data.json from the lists below. Safe to run again: older topics already in the file are kept.
// The lists were read by machine from the Movement Advancement Project's equality maps (data as of 19-20 Dec 2026).
// See SOURCES.md. To update: change a list, change CHECKED, run `node scripts/refresh-data.mjs`.
import { readFileSync, writeFileSync } from 'node:fs';
const FILE = 'src/data/states-data.json', CHECKED = '2026-12-20';
const SOURCE = 'Movement Advancement Project equality maps (data as of 19-20 Dec 2026), read by machine, not yet checked by a person';
const set = (s) => new Set(s.split(' '));
const NAMES = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming' };
const CARE = set('AL AZ AR CO FL GA ID IN IA KS KY LA MS MO MT NE NH NC ND OH OK SC SD TN TX UT WV WY');
const CARE_NOTE = { MT: 'ban permanently blocked by a court', KS: 'ban temporarily blocked by a court', AZ: 'surgery only', CO: 'surgery only' };
const SHIELD = set('AZ CA CO CT DE DC HI IL ME MD MA MN NJ NM NY OR RI VT WA');
const X_LICENCE = set('CA CO CT DC HI IL ME MD MA MI MN NV NH NJ NM NY OR PA RI UT VT VA WA');
const X_BIRTH = set('CA CO CT DC IL ME MA MI NV NJ NM NY OR RI UT VT WA');
const BATHROOM = set('AL AR FL ID IA KS KY LA MS MT ND OH OK SC SD TN TX UT VA WV WY');
const SPORTS = set('AL AZ AR CO FL GA ID IN IA KS KY LA MS MO MT NE NH NC ND OH OK SC SD TN TX UT WA WV WY');
const SPORTS_AGENCY = set('AK VA'), SPORTS_BLOCKED = set('CO WA');

const old = JSON.parse(readFileSync(FILE, 'utf8')), out = {};
for (const [c, name] of Object.entries(NAMES)) {
  const care = CARE.has(c) ? CARE_NOTE[c] ?? 'ban in effect' : 'none listed';
  const sports = SPORTS_BLOCKED.has(c) ? 'ban blocked by a court' : SPORTS.has(c) ? 'ban in state law' : SPORTS_AGENCY.has(c) ? 'ban by agency policy' : 'none listed';
  const bath = BATHROOM.has(c) ? (c === 'VA' ? 'ban by agency policy, unevenly enforced' : 'ban in state law') : 'none listed';
  const current = { careForMinors: care, shieldLaw: SHIELD.has(c), xMarkerLicence: X_LICENCE.has(c), xMarkerBirthCert: X_BIRTH.has(c), k12Bathrooms: bath, schoolSports: sports, _updated: CHECKED, _source: SOURCE };
  const careOn = care === 'ban in effect', bathOn = bath === 'ban in state law', sportsOn = sports === 'ban in state law';
  const status = (careOn && (bathOn || sportsOn)) || (bathOn && sportsOn) ? 'negative'
    : current.shieldLaw && care === 'none listed' && bath === 'none listed' && (sports === 'none listed' || sports === 'ban blocked by a court') ? 'positive' : 'mixed';
  const summary = [
    care === 'ban in effect' ? 'Bans best-practice medical care for trans minors.' : care === 'none listed' ? 'No ban on medical care for trans minors is listed.' : care === 'surgery only' ? 'Bans surgery for trans minors; other care is not banned.' : `Passed a ban on medical care for trans minors; ${care.replace('ban ', '')}.`,
    current.shieldLaw ? 'Has a shield law or order protecting care.' : 'No shield law.',
    current.xMarkerLicence ? `X marker on licences${current.xMarkerBirthCert ? ' and birth certificates.' : ' only.'}` : 'No X marker on licences.',
    bath === 'none listed' ? 'No K-12 bathroom ban listed.' : `K-12 bathrooms: ${bath}.`,
    sports === 'none listed' ? 'No school sports ban listed.' : `School sports: ${sports}.`,
  ].join(' ');
  const e = { name, status, statusReason: ['careForMinors', 'shieldLaw', 'k12Bathrooms', 'schoolSports'], summary, lastUpdated: CHECKED, concerns: { current } };
  const was = old[c];
  if (was) {
    const earlier = Object.entries(was.concerns ?? {}).filter(([k]) => k !== 'current');
    if (earlier.length) { e.summary2025 = was.summary2025 ?? was.summary; e.status2025 = was.status2025 ?? was.status; for (const [k, v] of earlier) e.concerns[k] = v; }
  }
  out[c] = e;
}
writeFileSync(FILE, JSON.stringify(out, null, 2) + '\n');
const tally = {}; for (const v of Object.values(out)) tally[v.status] = (tally[v.status] ?? 0) + 1;
console.log('states:', Object.keys(out).length, JSON.stringify(tally));
