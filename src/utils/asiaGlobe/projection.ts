import type { GeographicCoordinate, GlobeLocation, GlobeVital } from '@/Data/SolutionGlobe'
import { TAU } from '@/utils/canvasMath'

export type DiscPoint = [horizontal: number, vertical: number]

interface DiscPosition {
  x: number
  y: number
}

export type Coastline = Record<string, readonly (readonly number[])[]>

export interface LandShapes {
  shapes: Record<string, Path2D>
  land: Path2D
}

export type PositionedGlobeLocation = GlobeLocation & DiscPosition

export interface PositionedGlobeVital extends GlobeVital, DiscPosition {
  countries: string[]
}

export type PositionedGlobePlace = PositionedGlobeLocation | PositionedGlobeVital

export interface RingPlaceLayout {
  places: PositionedGlobePlace[]
  sector: number
  startAngle: number
}

export const DEGREE = Math.PI / 180
export const GLOBE_CENTER: GeographicCoordinate = { longitude: 104, latitude: 17 }
export const VISIBLE_HEMISPHERE = 0.88

const COASTLINE_SCALE = 10
const RING_RADIUS = 0.62
const RING_CENTER_OFFSET = 0.02

const centerSin = Math.sin(GLOBE_CENTER.latitude * DEGREE)
const centerCos = Math.cos(GLOBE_CENTER.latitude * DEGREE)

export function projectToDisc(longitude: number, latitude: number): DiscPoint {
  const lambda = (longitude - GLOBE_CENTER.longitude) * DEGREE
  const phi = latitude * DEGREE
  let x = Math.cos(phi) * Math.sin(lambda)
  let y = centerCos * Math.sin(phi) - centerSin * Math.cos(phi) * Math.cos(lambda)
  const isFarSide = centerSin * Math.sin(phi) + centerCos * Math.cos(phi) * Math.cos(lambda) < 0
  if (isFarSide) {
    const distance = Math.hypot(x, y)
    x /= distance
    y /= distance
  }
  return [x / VISIBLE_HEMISPHERE, -y / VISIBLE_HEMISPHERE]
}

export function discToGeo(x: number, y: number): GeographicCoordinate {
  const viewX = x * VISIBLE_HEMISPHERE
  const viewY = -y * VISIBLE_HEMISPHERE
  const depth = Math.sqrt(Math.max(0, 1 - viewX * viewX - viewY * viewY))
  const latitude = Math.asin(Math.min(1, viewY * centerCos + depth * centerSin)) / DEGREE
  const longitude = GLOBE_CENTER.longitude + Math.atan2(viewX, depth * centerCos - viewY * centerSin) / DEGREE
  return { longitude, latitude }
}

function ringsToPath(rings: readonly (readonly number[])[]): Path2D {
  const path = new Path2D()
  for (const ring of rings) {
    for (let index = 0; index < ring.length; index += 2) {
      const [x, y] = projectToDisc(ring[index] / COASTLINE_SCALE, ring[index + 1] / COASTLINE_SCALE)
      if (index) {
        path.lineTo(x, y)
      } else {
        path.moveTo(x, y)
      }
    }
    path.closePath()
  }
  return path
}

export function buildLandShapes(coastline: Coastline): LandShapes {
  const shapes = Object.fromEntries<Path2D>(
    Object.entries(coastline).map(([code, rings]) => [code, ringsToPath(rings)]),
  )
  const land = new Path2D()
  Object.values(shapes).forEach((shape) => land.addPath(shape))
  return { shapes, land }
}

const angleFromCenter = (place: DiscPosition): number => Math.atan2(place.y - RING_CENTER_OFFSET, place.x)

function placeVitalsOnRing(vitals: readonly GlobeVital[]): PositionedGlobeVital[] {
  return vitals.map((vital, index) => {
    const angle = ((index + 0.5) / vitals.length) * TAU - Math.PI / 2
    return {
      ...vital,
      countries: [],
      x: Math.cos(angle) * RING_RADIUS,
      y: Math.sin(angle) * RING_RADIUS + RING_CENTER_OFFSET,
    }
  })
}

function placeLocationsOnMap(locations: readonly GlobeLocation[]): PositionedGlobeLocation[] {
  return locations
    .map((location) => {
      const [x, y] = projectToDisc(location.longitude, location.latitude)
      return { ...location, x, y }
    })
    .sort((first, second) => angleFromCenter(first) - angleFromCenter(second))
}

export function layoutRingPlaces(
  places: readonly GlobeLocation[] | readonly GlobeVital[],
  isVitals: boolean,
): RingPlaceLayout {
  const positioned = isVitals
    ? placeVitalsOnRing(places as readonly GlobeVital[])
    : placeLocationsOnMap(places as readonly GlobeLocation[])
  const sector = TAU / positioned.length

  let sinSum = 0
  let cosSum = 0
  positioned.forEach((place, index) => {
    const offset = angleFromCenter(place) - (index + 0.5) * sector
    sinSum += Math.sin(offset)
    cosSum += Math.cos(offset)
  })

  return {
    places: positioned,
    sector,
    startAngle: Math.atan2(sinSum, cosSum),
  }
}
