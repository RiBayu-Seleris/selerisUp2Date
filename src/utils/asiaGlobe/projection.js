import { TAU } from "@/utils/canvasMath";

export const DEGREE = Math.PI / 180;
export const GLOBE_CENTER = { longitude: 104, latitude: 17 };
export const VISIBLE_HEMISPHERE = 0.88;

const COASTLINE_SCALE = 10;
const RING_RADIUS = 0.62;
const RING_CENTER_OFFSET = 0.02;

const centerSin = Math.sin(GLOBE_CENTER.latitude * DEGREE);
const centerCos = Math.cos(GLOBE_CENTER.latitude * DEGREE);

export function projectToDisc(longitude, latitude) {
  const lambda = (longitude - GLOBE_CENTER.longitude) * DEGREE;
  const phi = latitude * DEGREE;
  let x = Math.cos(phi) * Math.sin(lambda);
  let y =
    centerCos * Math.sin(phi) - centerSin * Math.cos(phi) * Math.cos(lambda);
  const isFarSide =
    centerSin * Math.sin(phi) + centerCos * Math.cos(phi) * Math.cos(lambda) <
    0;
  if (isFarSide) {
    const distance = Math.hypot(x, y);
    x /= distance;
    y /= distance;
  }
  return [x / VISIBLE_HEMISPHERE, -y / VISIBLE_HEMISPHERE];
}

export function discToGeo(x, y) {
  const viewX = x * VISIBLE_HEMISPHERE;
  const viewY = -y * VISIBLE_HEMISPHERE;
  const depth = Math.sqrt(Math.max(0, 1 - viewX * viewX - viewY * viewY));
  const latitude =
    Math.asin(Math.min(1, viewY * centerCos + depth * centerSin)) / DEGREE;
  const longitude =
    GLOBE_CENTER.longitude +
    Math.atan2(viewX, depth * centerCos - viewY * centerSin) / DEGREE;
  return { longitude, latitude };
}

function ringsToPath(rings) {
  const path = new Path2D();
  for (const ring of rings) {
    for (let index = 0; index < ring.length; index += 2) {
      const [x, y] = projectToDisc(
        ring[index] / COASTLINE_SCALE,
        ring[index + 1] / COASTLINE_SCALE,
      );
      if (index) {
        path.lineTo(x, y);
      } else {
        path.moveTo(x, y);
      }
    }
    path.closePath();
  }
  return path;
}

export function buildLandShapes(coastline) {
  const shapes = Object.fromEntries(
    Object.entries(coastline).map(([code, rings]) => [
      code,
      ringsToPath(rings),
    ]),
  );
  const land = new Path2D();
  Object.values(shapes).forEach((shape) => land.addPath(shape));
  return { shapes, land };
}

const angleFromCenter = (place) =>
  Math.atan2(place.y - RING_CENTER_OFFSET, place.x);

function placeVitalsOnRing(vitals) {
  return vitals.map((vital, index) => {
    const angle = ((index + 0.5) / vitals.length) * TAU - Math.PI / 2;
    return {
      ...vital,
      countries: [],
      x: Math.cos(angle) * RING_RADIUS,
      y: Math.sin(angle) * RING_RADIUS + RING_CENTER_OFFSET,
    };
  });
}

function placeLocationsOnMap(locations) {
  return locations
    .map((location) => {
      const [x, y] = projectToDisc(location.longitude, location.latitude);
      return { ...location, x, y };
    })
    .sort((first, second) => angleFromCenter(first) - angleFromCenter(second));
}

export function layoutRingPlaces(places, isVitals) {
  const positioned = isVitals
    ? placeVitalsOnRing(places)
    : placeLocationsOnMap(places);
  const sector = TAU / positioned.length;

  let sinSum = 0;
  let cosSum = 0;
  positioned.forEach((place, index) => {
    const offset = angleFromCenter(place) - (index + 0.5) * sector;
    sinSum += Math.sin(offset);
    cosSum += Math.cos(offset);
  });

  return {
    places: positioned,
    sector,
    startAngle: Math.atan2(sinSum, cosSum),
  };
}
