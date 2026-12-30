import { onBeforeUnmount, onMounted } from "vue";
import { useAnimationLoop } from "@/composables/useAnimationLoop";
import { getPixelRatio } from "@/utils/canvasMath";
import { layoutCtaDonut, paintDonutTiles } from "@/utils/donutTiles";

const FRAME_GAP = 32;
const WAVE_INTERVAL = 5;
const WAVE_SPREAD = 1.5;
const WIDE_LAYOUT_QUERY = "(min-width: 1024px)";

const textRightEdge = (panel, copy) => {
  const textRange = document.createRange();
  textRange.selectNodeContents(copy);
  return (
    textRange.getBoundingClientRect().right - panel.getBoundingClientRect().left
  );
};

export function useCtaMosaic({ panelRef, canvasRef, copyRef }) {
  let context = null;
  let wideLayoutQuery = null;
  let tiles = [];
  let sentAt = 0;
  let resizeObserver = null;

  const paint = (seconds) => {
    if (!context) return;
    const panel = panelRef.value;
    paintDonutTiles(context, tiles, {
      width: panel.clientWidth,
      height: panel.clientHeight,
      seconds,
      sentAt,
    });
  };

  const animation = useAnimationLoop(panelRef, {
    drawFrame: (now) => {
      const seconds = now / 1000;
      if (seconds - sentAt > WAVE_INTERVAL) sentAt = seconds;
      paint(seconds);
    },
    minFrameGap: FRAME_GAP,
  });

  const measureLayout = () => {
    if (!context) return;
    const panel = panelRef.value;
    const canvas = canvasRef.value;
    const copy = copyRef.value;
    const width = panel.clientWidth;
    const height = panel.clientHeight;
    const pixelRatio = getPixelRatio();
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const isStacked = !wideLayoutQuery.matches;
    tiles = layoutCtaDonut({
      width,
      height,
      isStacked,
      copyBottom: copy.offsetTop + copy.offsetHeight,
      textRight: isStacked ? 0 : textRightEdge(panel, copy),
    });
    paint(animation.getLastFrameTime() / 1000);
  };

  const triggerWave = () => {
    const seconds = animation.getLastFrameTime() / 1000;
    if (seconds - sentAt > WAVE_SPREAD) sentAt = seconds;
  };

  onMounted(() => {
    context = canvasRef.value.getContext("2d");
    wideLayoutQuery = window.matchMedia(WIDE_LAYOUT_QUERY);
    resizeObserver = new ResizeObserver(measureLayout);
    resizeObserver.observe(panelRef.value);
    resizeObserver.observe(copyRef.value);
  });

  onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    context = null;
  });

  return { triggerWave };
}
