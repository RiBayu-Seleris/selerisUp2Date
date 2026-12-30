import { computed, onBeforeUnmount, onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { GLOBE_PLACES } from "@/Data/SolutionGlobe";
import { useAnimationLoop } from "@/composables/useAnimationLoop";
import { prepareGlobeGeography } from "@/utils/asiaGlobe/geography";
import { renderGlobeFrame } from "@/utils/asiaGlobe/globeFrame";
import { GLOBE_PALETTES } from "@/utils/asiaGlobe/palettes";
import { createBaseLayer } from "@/utils/asiaGlobe/texture";
import { getPixelRatio } from "@/utils/canvasMath";
import { useIsDark } from "@/utils/useIsDark";

const FRAME_GAP = 30;
const VISIBILITY_MARGIN = "200px";
const DEFAULT_MODE = "asean";

export function useAsiaGlobe({ canvasRef, mode }) {
  const isDark = useIsDark();
  const { t } = useI18n();
  const globeMode = GLOBE_PLACES[mode] ? mode : DEFAULT_MODE;
  const placeLabels = computed(() =>
    Object.fromEntries(
      GLOBE_PLACES[globeMode].map(({ key }) => [
        key,
        t(`solutionPage.showcase.globePlaces.${key}`),
      ]),
    ),
  );

  let context = null;
  let canvasWidth = 0;
  let geography = null;
  let baseLayers = {};
  let resizeObserver = null;

  const getBaseLayer = (themeName) => {
    baseLayers[themeName] ||= createBaseLayer(
      GLOBE_PALETTES[themeName],
      geography,
    );
    return baseLayers[themeName];
  };

  const drawFrame = (now, isStill) => {
    if (!context || !geography || !canvasWidth) return;
    const themeName = isDark.value ? "dark" : "light";
    renderGlobeFrame(context, {
      now,
      isStill,
      canvasWidth,
      pixelWidth: canvasRef.value.width,
      palette: GLOBE_PALETTES[themeName],
      baseLayer: getBaseLayer(themeName),
      geography,
      labels: placeLabels.value,
    });
  };

  const animation = useAnimationLoop(canvasRef, {
    drawFrame,
    minFrameGap: FRAME_GAP,
    rootMargin: VISIBILITY_MARGIN,
  });

  const measureCanvas = () => {
    const canvas = canvasRef.value;
    if (!context || !canvas) return;
    canvasWidth = canvas.clientWidth;
    const size = Math.round(canvasWidth * getPixelRatio());
    canvas.width = size;
    canvas.height = size;
    if (animation.isVisible.value) animation.redraw();
  };

  const requestFrameIfVisible = () => {
    if (animation.isVisible.value) animation.requestFrame();
  };

  onMounted(() => {
    context = canvasRef.value.getContext("2d");
    geography = prepareGlobeGeography(globeMode);
    resizeObserver = new ResizeObserver(measureCanvas);
    resizeObserver.observe(canvasRef.value);
  });

  watch(isDark, requestFrameIfVisible);
  watch(placeLabels, requestFrameIfVisible);

  onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    context = null;
    geography = null;
    baseLayers = {};
  });
}
