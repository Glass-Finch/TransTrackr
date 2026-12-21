import { useEffect, useState } from 'react'
import { MapContainer, GeoJSON } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './App.module.css'
import initialStatesData from './data/states-data.json'

// Fix Leaflet default icon issue
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

type StateStatus = 'positive' | 'negative' | 'mixed' | 'unknown'

type Fact = boolean | string | number | null | { count: number | null; ratePer100k: number | null }
type Topic = Record<string, Fact> & { _updated?: string; _source?: string }

interface StateInfo {
  name: string
  status: StateStatus
  summary: string
  lastUpdated?: string
  concerns?: Record<string, Topic>
}

/** Law data older than this is shown with a warning. People plan moves and road trips from this map. */
const STALE_AFTER_MONTHS = 6

const STATUS_WORDS: Record<string, string> = { positive: 'Protective', negative: 'Hostile', mixed: 'Mixed', unknown: 'Not reviewed' }

const TOPIC_LABELS: Record<string, string> = {
  current: 'Where things stand',
  healthcare: 'Healthcare',
  legalRecognition: 'ID documents',
  antiDiscrimination: 'Discrimination law',
  safetyJustice: 'Safety and courts',
  youthSchool: 'Youth and school',
  familyRights: 'Family',
  violenceData: 'Violence data',
}

const FACT_LABELS: Record<string, string> = {
  careForMinors: 'Medical care for minors',
  xMarkerLicence: 'X marker on licences',
  xMarkerBirthCert: 'X marker on birth certificates',
  k12Bathrooms: 'K-12 bathrooms',
  schoolSports: 'School sports',
  minorBan: 'Ban on care for minors',
  adultRestrictions: 'Limits on adult care',
  criminalPenalty: 'Criminal penalties for care',
  shieldLaw: 'Shield law',
  bcSelfAttest: 'Birth certificate by self-attestation',
  dlSelfAttest: "Driver's licence by self-attestation",
  xMarker: 'X marker available',
  employment: 'Employment protection',
  housingPublicAcc: 'Housing and public places protection',
  insuranceCoverage: 'Insurance must cover care',
  hateCrimeCoversGI: 'Hate crime law covers gender identity',
  panicDefenseBanned: 'Panic defence banned',
  prisonPlacementGI: 'Prison placement by gender identity',
  forcedOutingBan: 'Ban on forced outing in schools',
  bathroomAccess: 'School bathrooms',
  sportsAccess: 'School sports',
  affirmingAbuse: 'Affirming a child treated as abuse',
  custodyPreferenceAffirm: 'Custody favours the affirming parent',
  adoptionInclusive: 'Adoption open to trans parents',
  homicides2024: 'Homicides, 2024',
  hateCrimes2023: 'Hate crimes, 2023',
  stateFundsPrevention: 'State funds prevention',
}

const showFact = (v: Fact): string => {
  if (v === null || v === undefined) return 'not recorded'
  if (typeof v === 'boolean') return v ? 'yes' : 'no'
  if (typeof v === 'object') return v.count === null ? 'not recorded' : `${v.count}${v.ratePer100k === null ? '' : ` (${v.ratePer100k} per 100k)`}`
  return String(v)
}

const asDate = (d?: string): Date | null => { if (!d) return null; const x = new Date(d); return isNaN(x.getTime()) ? null : x }
const isStale = (d: Date | null) => d !== null && monthsSince(d) > STALE_AFTER_MONTHS
const monthsSince = (d: Date, now = new Date()) => (now.getFullYear() - d.getFullYear()) * 12 + now.getMonth() - d.getMonth()
const monthYear = (d: Date) => d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })

// Add state name to code mapping
const stateNameToCode: Record<string, string> = {
  'Alabama': 'AL',
  'Alaska': 'AK',
  'Arizona': 'AZ',
  'Arkansas': 'AR',
  'California': 'CA',
  'Colorado': 'CO',
  'Connecticut': 'CT',
  'Delaware': 'DE',
  'District of Columbia': 'DC',
  'Florida': 'FL',
  'Georgia': 'GA',
  'Hawaii': 'HI',
  'Idaho': 'ID',
  'Illinois': 'IL',
  'Indiana': 'IN',
  'Iowa': 'IA',
  'Kansas': 'KS',
  'Kentucky': 'KY',
  'Louisiana': 'LA',
  'Maine': 'ME',
  'Maryland': 'MD',
  'Massachusetts': 'MA',
  'Michigan': 'MI',
  'Minnesota': 'MN',
  'Mississippi': 'MS',
  'Missouri': 'MO',
  'Montana': 'MT',
  'Nebraska': 'NE',
  'Nevada': 'NV',
  'New Hampshire': 'NH',
  'New Jersey': 'NJ',
  'New Mexico': 'NM',
  'New York': 'NY',
  'North Carolina': 'NC',
  'North Dakota': 'ND',
  'Ohio': 'OH',
  'Oklahoma': 'OK',
  'Oregon': 'OR',
  'Pennsylvania': 'PA',
  'Rhode Island': 'RI',
  'South Carolina': 'SC',
  'South Dakota': 'SD',
  'Tennessee': 'TN',
  'Texas': 'TX',
  'Utah': 'UT',
  'Vermont': 'VT',
  'Virginia': 'VA',
  'Washington': 'WA',
  'West Virginia': 'WV',
  'Wisconsin': 'WI',
  'Wyoming': 'WY',
  'Puerto Rico': 'PR'
}

interface GeoJSONFeature {
  type: string
  properties: {
    name: string
    density: number
  }
  geometry: Record<string, unknown>
}

function App() {
  const [geoJsonData, setGeoJsonData] = useState<GeoJSON.GeoJsonObject | null>(null)
  const [statesInfo] = useState<Record<string, StateInfo>>(initialStatesData as Record<string, StateInfo>)
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadingPhase, setLoadingPhase] = useState<'map' | 'data'>('map')
  const [error, setError] = useState<string | null>(null)

  // Fetch GeoJSON data
  useEffect(() => {
    const loadMapData = async () => {
      try {
        setLoadingPhase('map')
        const response = await fetch('/us-states.json')
        if (!response.ok) throw new Error('Failed to load map data')
        
        const data = await response.json()
        setGeoJsonData(data)
        
        // Simulate loading state data (in real app, this would be another fetch)
        setLoadingPhase('data')
        setTimeout(() => {
          setIsLoading(false)
        }, 500)
      } catch {
        setError('Unable to load map data. Please try again.')
        setIsLoading(false)
      }
    }

    loadMapData()
  }, [])

  // Get color based on state status
  const getStateColor = (stateCode: string): string => {
    const status = statesInfo[stateCode]?.status || 'unknown'
    switch (status) {
      case 'positive': return '#2f9fe0'
      case 'negative': return '#3a2a4d'
      case 'mixed': return '#f2b441'
      default: return '#cfc9d6'
    }
  }

  // Style function for GeoJSON features
  const styleFeature = (feature: GeoJSONFeature | undefined) => {
    if (!feature) return {}
    const stateCode = stateNameToCode[feature.properties.name]
    return {
      fillColor: getStateColor(stateCode),
      weight: 1,
      opacity: 1,
      color: '#ffffff',
      fillOpacity: selectedState === stateCode ? 1 : 0.92
    }
  }

  // Handle feature interactions
const onEachFeature = (feature: GeoJSONFeature, layer: L.Layer) => {
  const stateCode = stateNameToCode[feature.properties.name]
  layer.on({
    click: () => {
      if (selectedState === stateCode) {
        setSelectedState(null)
      } else {
        setSelectedState(stateCode)
      }
    },
      mouseover: (e: L.LeafletMouseEvent) => {
        const target = e.target as L.Path
        target.setStyle({
          fillOpacity: 1, weight: 2.5
        })
      },
      mouseout: (e: L.LeafletMouseEvent) => {
        const target = e.target as L.Path
        target.setStyle({
          fillOpacity: selectedState === stateCode ? 1 : 0.92, weight: 1
        })
      }
    })
  }

  // Handle retry
  const handleRetry = () => {
    setError(null)
    setIsLoading(true)
    window.location.reload()
  }

  // Render loading state
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingOverlay}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>
            {loadingPhase === 'map' ? 'Loading map...' : 'Loading state information...'}
          </p>
        </div>
      </div>
    )
  }

  // Render error state
  if (error || !geoJsonData) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <p className={styles.errorMessage}>{error || 'Unable to load map data'}</p>
          <button className={styles.retryButton} onClick={handleRetry}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const codeToName = Object.fromEntries(Object.entries(stateNameToCode).map(([n, c]) => [c, n]))
  const selectedStateInfo = selectedState ? statesInfo[selectedState] ?? null : null
  const checked = selectedStateInfo ? asDate(selectedStateInfo.lastUpdated) : null

  return (
    <div className={styles.container}>
      <div className={styles.flag} aria-hidden="true" />
      <header className={styles.header}>
        <h1 className={styles.title}>TransTrackr</h1>
        <p className={styles.subtitle}>Where the law stands for trans people in every US state. Tap a state. Every fact shows when it was last checked.</p>
        <ul className={styles.tally}>
          {([['positive', 'Protective', '#2f9fe0'], ['mixed', 'Mixed', '#f2b441'], ['negative', 'Hostile', '#3a2a4d']] as const).map(([k, label, colour]) => (
            <li key={k} className={styles.chip}><span className={styles.dot} style={{ background: colour }} />{Object.values(statesInfo).filter((v) => v.status === k).length} {label}</li>
          ))}
          <li className={styles.chip}><span className={styles.dot} style={{ background: '#cfc9d6' }} />Grey: not reviewed</li>
        </ul>
      </header>

      {/* Map */}
      <div className={styles.mapWrapper}>
        <MapContainer
          center={[39.8283, -98.5795]}
          zoom={window.innerWidth < 600 ? 3 : 4}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
          zoomControl={true}
        >
          <GeoJSON
            data={geoJsonData}
            style={styleFeature as L.StyleFunction}
            onEachFeature={onEachFeature as unknown as (feature: GeoJSON.Feature, layer: L.Layer) => void}
          />
        </MapContainer>
      </div>

      <p className={styles.note}>
        Data from the Movement Advancement Project's equality maps, read by machine in December 2026 and not yet checked by a person. This is not legal advice. Confirm with a current source before you travel or move.
      </p>

      {/* State Info Panel */}
      {selectedState && !selectedStateInfo && (
        <div className={styles.infoPanel} onClick={() => setSelectedState(null)}>
          <div className={styles.infoPanelContent}>
            <h2 className={styles.stateName}>{codeToName[selectedState] ?? selectedState}</h2>
            <span className={`${styles.statusBadge} ${styles.statusUnknown}`}>not reviewed</span>
            <p className={styles.summary}>Nobody has reviewed this state for the tracker yet. Grey on the map means no data, not safe and not unsafe.</p>
            <p className={styles.closeHint}>Tap anywhere to close</p>
          </div>
        </div>
      )}
      {selectedStateInfo && (
        <div 
          className={styles.infoPanel}
          onClick={() => setSelectedState(null)}
        >
          <div className={styles.infoPanelContent}>
            <h2 className={styles.stateName}>{selectedStateInfo.name}</h2>
            <span className={`${styles.statusBadge} ${styles[`status${selectedStateInfo.status.charAt(0).toUpperCase() + selectedStateInfo.status.slice(1)}`]}`}>
              {STATUS_WORDS[selectedStateInfo.status] ?? selectedStateInfo.status}
            </span>
            {isStale(checked) && (
              <p className={styles.staleWarning} role="alert">
                Last checked {monthsSince(checked!)} months ago. Laws in this area change fast. Confirm with a current source before you travel, move or rely on this.
              </p>
            )}
            <p className={styles.summary}>{selectedStateInfo.summary}</p>
            {Object.entries(selectedStateInfo.concerns ?? {}).map(([topic, facts]) => (
              <div key={topic} className={styles.topic}>
                <h3 className={styles.topicTitle}>
                  {TOPIC_LABELS[topic] ?? topic}
                  {asDate(facts._updated) && <span className={isStale(asDate(facts._updated)) ? styles.oldTag : styles.freshTag}>{isStale(asDate(facts._updated)) ? 'old: ' : 'checked '}{monthYear(asDate(facts._updated)!)}</span>}
                </h3>
                <dl className={styles.facts}>
                  {Object.entries(facts).filter(([k]) => !k.startsWith('_')).map(([k, v]) => (
                    <div key={k} className={styles.factRow}>
                      <dt>{FACT_LABELS[k] ?? k}</dt>
                      <dd>{showFact(v as Fact)}</dd>
                    </div>
                  ))}
                </dl>
                {facts._source && <p className={styles.source}>Source: {facts._source}</p>}
              </div>
            ))}
            <p className={styles.lastUpdated}>
              {checked ? `Checked: ${monthYear(checked)}` : 'No check date recorded'}
            </p>
            <p className={styles.closeHint}>Tap anywhere to close</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App