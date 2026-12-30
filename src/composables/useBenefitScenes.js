import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useAnimationLoop } from "@/composables/useAnimationLoop";
import { BENEFIT_PALETTES, BENEFIT_SCENES } from "@/utils/benefitScenes";
import { getPixelRatio } from "@/utils/canvasMath";
import { useIsDark } from "@/utils/useIsDark";

const SCENE_SIZE = 200;
const FRAME_GAP = 15;
const VISIBILITY_MARGIN = "0px 0px -12% 0px";

export function useBenefitScenes(boardRef) {
  const isDark = useIsDark();
  const isWaitingForReveal = ref(true);
  let views = [];
  let resizeObserver = null;

  const drawScenes = (now, isStill) => {
    const palette = isDark.value
      ? BENEFIT_PALETTES.dark
      : BENEFIT_PALETTES.light;
    for (const { canvas, context, scene } of views) {
      const unit = canvas.width / SCENE_SIZE;
      if (!unit) continue;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(
        unit,
        0,
        0,
        unit,
        canvas.width / 2,
        canvas.height / 2,
      );
      context.lineWidth = SCENE_SIZE / canvas.clientWidth;
      context.save();
      scene.draw(context, palette, isStill ? scene.stillSeconds : now / 1000);
      context.restore();
    }
  };

  const animation = useAnimationLoop(boardRef, {
    drawFrame: drawScenes,
    minFrameGap: FRAME_GAP,
    rootMargin: VISIBILITY_MARGIN,
    onVisibilityChange: (isVisible) => {
      if (isVisible) isWaitingForReveal.value = false;
    },
  });

  const measureCanvases = () => {
    const pixelRatio = getPixelRatio();
    for (const { canvas } of views) {
      const size = Math.round(canvas.clientWidth * pixelRatio);
      canvas.width = size;
      canvas.height = size;
    }
    animation.redraw();
  };

  onMounted(() => {
    if (animation.prefersReducedMotion.value) {
      isWaitingForReveal.value = false;
    }
    views = [...boardRef.value.querySelectorAll("canvas[data-scene]")].map(
      (canvas) => ({
        canvas,
        context: canvas.getContext("2d"),
        scene: BENEFIT_SCENES[canvas.dataset.scene],
      }),
    );
    resizeObserver = new ResizeObserver(measureCanvases);
    resizeObserver.observe(boardRef.value);
  });

  watch(isDark, () => animation.redraw());

  onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    views = [];
  });

  return { isWaitingForReveal };
}
