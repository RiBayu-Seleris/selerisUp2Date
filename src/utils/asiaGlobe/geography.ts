import coastline from '@/Data/asiaCoastline.json'
import { GLOBE_PLACES, VITALS_GLOBE } from '@/Data/SolutionGlobe'
import type { GlobeMode } from '@/Data/SolutionGlobe'
import { createContours, createLandMask } from '@/utils/asiaGlobe/landMask'
import type { LandMask } from '@/utils/asiaGlobe/landMask'
import { buildLandShapes, layoutRingPlaces } from '@/utils/asiaGlobe/projection'
import type { LandShapes, RingPlaceLayout } from '@/utils/asiaGlobe/projection'

export interface GlobeGeography extends LandShapes, RingPlaceLayout {
  isVitals: boolean
  mask: LandMask
  contours: Path2D
}

export function prepareGlobeGeography(mode: GlobeMode): GlobeGeography {
  const isVitals = mode === VITALS_GLOBE
  const { shapes, land } = buildLandShapes(coastline)
  const mask = createLandMask(land, isVitals)
  return {
    isVitals,
    shapes,
    land,
    mask,
    contours: createContours(mask),
    ...layoutRingPlaces(GLOBE_PLACES[mode], isVitals),
  }
}
