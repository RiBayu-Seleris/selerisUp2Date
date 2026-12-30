import coastline from "@/Data/asiaCoastline.json";
import { GLOBE_PLACES, VITALS_GLOBE } from "@/Data/SolutionGlobe";
import { createContours, createLandMask } from "@/utils/asiaGlobe/landMask";
import {
  buildLandShapes,
  layoutRingPlaces,
} from "@/utils/asiaGlobe/projection";

export function prepareGlobeGeography(mode) {
  const isVitals = mode === VITALS_GLOBE;
  const { shapes, land } = buildLandShapes(coastline);
  const mask = createLandMask(land, isVitals);
  return {
    isVitals,
    shapes,
    land,
    mask,
    contours: createContours(mask),
    ...layoutRingPlaces(GLOBE_PLACES[mode], isVitals),
  };
}
