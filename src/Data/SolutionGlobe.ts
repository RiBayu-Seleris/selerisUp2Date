export const VITALS_GLOBE = 'vitals'

export interface GeographicCoordinate {
  longitude: number
  latitude: number
}

export interface GlobeLocation extends GeographicCoordinate {
  key: string
  countries: string[]
}

export interface GlobeVital {
  key: string
  value: string
  unit: string
}

export interface GlobePlaces {
  asean: GlobeLocation[]
  indonesia: GlobeLocation[]
  regions: GlobeLocation[]
  [VITALS_GLOBE]: GlobeVital[]
}

export type GlobeMode = keyof GlobePlaces

const ASEAN_COUNTRIES = ['MM', 'LA', 'TH', 'VN', 'KH', 'PH', 'BN', 'MY', 'SG', 'ID', 'TL']

export const GLOBE_PLACES: GlobePlaces = {
  asean: [
    { key: 'myanmar', countries: ['MM'], longitude: 96, latitude: 21 },
    { key: 'laos', countries: ['LA'], longitude: 102.6, latitude: 19.5 },
    { key: 'thailand', countries: ['TH'], longitude: 101, latitude: 15.5 },
    { key: 'vietnam', countries: ['VN'], longitude: 108, latitude: 14 },
    { key: 'cambodia', countries: ['KH'], longitude: 105, latitude: 12.6 },
    { key: 'philippines', countries: ['PH'], longitude: 122, latitude: 13 },
    { key: 'brunei', countries: ['BN'], longitude: 114.7, latitude: 4.5 },
    { key: 'malaysia', countries: ['MY'], longitude: 102.3, latitude: 4.2 },
    { key: 'singapore', countries: ['SG'], longitude: 103.8, latitude: 1.35 },
    { key: 'indonesia', countries: ['ID'], longitude: 113.5, latitude: -1 },
    { key: 'timorLeste', countries: ['TL'], longitude: 125.8, latitude: -8.8 },
  ],
  indonesia: [
    { key: 'sumatra', countries: ['ID'], longitude: 101.5, latitude: 0 },
    { key: 'java', countries: ['ID'], longitude: 110, latitude: -7.2 },
    {
      key: 'baliNusaTenggara',
      countries: ['ID'],
      longitude: 118.5,
      latitude: -8.6,
    },
    { key: 'papua', countries: ['ID'], longitude: 137, latitude: -4 },
    { key: 'maluku', countries: ['ID'], longitude: 128.5, latitude: -2.5 },
    { key: 'sulawesi', countries: ['ID'], longitude: 121, latitude: -2 },
    { key: 'kalimantan', countries: ['ID'], longitude: 114, latitude: 0.5 },
  ],
  regions: [
    {
      key: 'southeastAsia',
      countries: ASEAN_COUNTRIES,
      longitude: 110,
      latitude: 4,
    },
    { key: 'eastAsia', countries: [], longitude: 116, latitude: 33 },
    { key: 'southAsia', countries: [], longitude: 78, latitude: 21 },
    { key: 'middleEast', countries: [], longitude: 53, latitude: 26 },
  ],
  [VITALS_GLOBE]: [
    { key: 'heartRate', value: '72', unit: 'bpm' },
    { key: 'hrv', value: '48', unit: 'ms' },
    { key: 'respiratoryRate', value: '16', unit: 'rpm' },
    { key: 'oxygen', value: '98', unit: '%' },
    { key: 'bloodPressure', value: '118/76', unit: 'mmHg' },
    { key: 'stress', value: '24', unit: '/ 100' },
    { key: 'bmi', value: '22.4', unit: 'kg/m²' },
    { key: 'biologicalAge', value: '38', unit: '' },
  ],
}
