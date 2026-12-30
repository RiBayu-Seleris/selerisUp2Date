import { nextTick, onBeforeUnmount, onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useAnimationLoop } from "@/composables/useAnimationLoop";
import { getPixelRatio, smoothStep } from "@/utils/canvasMath";
import {
  createRibbonGrid,
  drawRibbonDots,
  narrowRibbonAreas,
  projectRibbon,
  wideRibbonAreas,
} from "@/utils/heroRibbon";
import { useIsDark } from "@/utils/useIsDark";

const LOOP_DURATION = 18000;
const STILL_PHASE = 0.12;
const INTRO_DURATION = 900;
const WIDE_LAYOUT_MIN_WIDTH = 1024;

const COLORS = {
  light: { ink: "#195279", accent: "#1AB24F" },
  dark: { ink: "#E8ECF3", accent: "#3DDC84" },
};

export function useHeroRibbon({
  sectionRef,
  canvasRef,
  copyRef,
  titleRef,
  artRef,
}) {
  const isDark = useIsDark();
  const { locale } = useI18n();
  let context = null;
  let grid = null;
  let ribbonArea = null;
  let clearArea = null;
  let startTime = 0;
  let resizeObserver = null;

  const measureWideLayout = (width, height, sectionTop) => {
    const copyParts = [...copyRef.value.children].map((part) =>
      part.getBoundingClientRect(),
    );
    return wideRibbonAreas({
      width,
      height,
      textTop: copyParts[0].top - sectionTop,
      textBottom: copyParts[copyParts.length - 1].bottom - sectionTop,
      titleWidth: titleRef.value.getBoundingClientRect().width,
    });
  };

  const measureNarrowLayout = (width, sectionTop) => {
    const art = artRef.value.getBoundingClientRect();
    const copy = copyRef.value.getBoundingClientRect();
    return narrowRibbonAreas({
      width,
      artTop: art.top - sectionTop,
      artHeight: art.height,
      copyTop: copy.top - sectionTop,
      copyHeight: copy.height,
    });
  };

  const measureLayout = () => {
    const section = sectionRef.value;
    const canvas = canvasRef.value;
    const width = section.clientWidth;
    const height = section.clientHeight;
    const pixelRatio = getPixelRatio();
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const isWide = width >= WIDE_LAYOUT_MIN_WIDTH;
    grid = createRibbonGrid(width, height, isWide);
    const sectionTop = section.getBoundingClientRect().top;
    ({ ribbonArea, clearArea } = isWide
      ? measureWideLayout(width, height, sectionTop)
      : measureNarrowLayout(width, sectionTop));
  };

  const drawFrame = (now, isStill) => {
    if (!grid) return;
    if (!startTime) startTime = now;
    const elapsed = isStill ? LOOP_DURATION * STILL_PHASE : now - startTime;
    projectRibbon(grid, ribbonArea, (elapsed / LOOP_DURATION) % 1);
    drawRibbonDots(context, grid, {
      clearArea,
      intro: isStill ? 1 : smoothStep(0, INTRO_DURATION, elapsed),
      colors: isDark.value ? COLORS.dark : COLORS.light,
    });
  };

  const animation = useAnimationLoop(sectionRef, { drawFrame });

  const refresh = () => {
    if (!context || !sectionRef.value) return;
    measureLayout();
    animation.requestFrame();
  };

  onMounted(() => {
    context = canvasRef.value.getContext("2d");
    resizeObserver = new ResizeObserver(refresh);
    resizeObserver.observe(sectionRef.value);
    document.fonts?.ready.then(refresh);
  });

  watch(isDark, refresh);
  watch(locale, () => nextTick(refresh));

  onBeforeUnmount(() => {
    resizeObserver?.disconnect();
    context = null;
  });
}
