import { onBeforeUnmount, onMounted, watch } from "vue";
import { useAnimationLoop } from "@/composables/useAnimationLoop";
import { ASK_PALETTES, measureAskGrid, paintAskGrid } from "@/utils/askTiles";
import { getPixelRatio } from "@/utils/canvasMath";
import { useIsDark } from "@/utils/useIsDark";

const FRAME_GAP = 32;
const NEVER_SENT = -99;

export function useAskMosaic({ boxRef, canvasRef }) {
  const isDark = useIsDark();
  let context = null;
  let grid = null;
  let sentAt = NEVER_SENT;
  let resizeObserver = null;

  const paint = (seconds) => {
    if (!context || !grid) return;
    paintAskGrid(context, grid, {
      palette: isDark.value ? ASK_PALETTES.dark : ASK_PALETTES.light,
      seconds,
      sentAt,
    });
  };

  const animation = useAnimationLoop(boxRef, {
    drawFrame: (now) => paint(now / 1000),
    minFrameGap: FRAME_GAP,
  });

  const measureLayout = () => {
    if (!context) return;
    const box = boxRef.value;
    const canvas = canvasRef.value;
    const width = box.clientWidth;
    const height = box.clientHeight;
    const pixelRatio = getPixelRatio();
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    grid = measureAskGrid(width, height);
    animation.redraw();
  };

  const triggerWave = () => {
    sentAt = performance.now() / 1000;
  };

  onMounted(() => {
    context = canvasRef.value.getContext("2d");
    resizeObserver = new ResizeObserver(measureLayout);
    resizeObserver.observe(boxRef.value);
  });

  watch(isDark, () => animation.redraw());

  onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    context = null;
  });

  return {
    triggerWave,
    isVisible: animation.isVisible,
    prefersReducedMotion: animation.prefersReducedMotion,
  };
}
