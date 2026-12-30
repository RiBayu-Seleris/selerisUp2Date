import { DISC_RADIUS, drawMapLayers } from "@/utils/asiaGlobe/mapLayers";
import {
  drawActiveSector,
  drawFrameMarks,
  drawMeasuringRing,
  drawOuterCurves,
  drawPlaceLabels,
  drawPointer,
} from "@/utils/asiaGlobe/ringLayers";
import { smoothStep } from "@/utils/canvasMath";

const REFERENCE_SIZE = 750;
const REFERENCE_CENTER = REFERENCE_SIZE / 2;
const HIGHLIGHT_DURATION = 3600;
const HIGHLIGHT_FADE_IN_END = 0.18;
const HIGHLIGHT_FADE_OUT_START = 0.88;
const SMALL_GLOBE_WIDTH = 460;

const SCENE_LAYERS = [
  drawMapLayers,
  drawPointer,
  drawMeasuringRing,
  drawPlaceLabels,
  drawActiveSector,
  drawFrameMarks,
  drawOuterCurves,
];

const hairlineWidth = (canvasWidth) =>
  Math.max(0.7, 0.9 * (REFERENCE_SIZE / canvasWidth) * 0.75);

const highlightProgress = (now) => {
  const turnProgress = (now % HIGHLIGHT_DURATION) / HIGHLIGHT_DURATION;
  return (
    smoothStep(0, HIGHLIGHT_FADE_IN_END, turnProgress) *
    (1 - smoothStep(HIGHLIGHT_FADE_OUT_START, 1, turnProgress))
  );
};

function buildScene({ now, isStill, canvasWidth, palette, geography, labels }) {
  const { places, shapes, startAngle, sector, isVitals } = geography;
  const activeIndex = isStill
    ? places.length - 2
    : Math.floor(now / HIGHLIGHT_DURATION) % places.length;
  return {
    palette,
    places,
    shapes,
    startAngle,
    sector,
    isVitals,
    activeIndex,
    place: places[activeIndex],
    middleAngle: startAngle + (activeIndex + 0.5) * sector,
    progress: isStill ? 1 : highlightProgress(now),
    seconds: now / 1000,
    isSmall: canvasWidth < SMALL_GLOBE_WIDTH,
    thinLine: hairlineWidth(canvasWidth),
    labelFor: (key) => labels[key],
  };
}

export function renderGlobeFrame(context, frame) {
  const unit = frame.pixelWidth / REFERENCE_SIZE;
  context.setTransform(
    unit,
    0,
    0,
    unit,
    REFERENCE_CENTER * unit,
    REFERENCE_CENTER * unit,
  );
  context.clearRect(
    -REFERENCE_CENTER,
    -REFERENCE_CENTER,
    REFERENCE_SIZE,
    REFERENCE_SIZE,
  );
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.drawImage(
    frame.baseLayer,
    -DISC_RADIUS,
    -DISC_RADIUS,
    DISC_RADIUS * 2,
    DISC_RADIUS * 2,
  );
  const scene = buildScene(frame);
  SCENE_LAYERS.forEach((drawLayer) => drawLayer(context, scene));
}
