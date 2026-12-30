import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { usePrefersReducedMotion } from "@/composables/usePrefersReducedMotion";

export function useAnimationLoop(targetRef, options) {
  const {
    drawFrame,
    minFrameGap = 0,
    rootMargin = "0px",
    onVisibilityChange = () => {},
  } = options;

  const prefersReducedMotion = usePrefersReducedMotion();
  const isVisible = ref(false);
  let frameId = 0;
  let lastFrameTime = 0;
  let visibilityObserver = null;

  const shouldKeepRunning = () =>
    isVisible.value && !prefersReducedMotion.value;

  const renderFrame = (now) => {
    if (now - lastFrameTime > minFrameGap) {
      lastFrameTime = now;
      drawFrame(now, prefersReducedMotion.value);
    }
    frameId = shouldKeepRunning() ? requestAnimationFrame(renderFrame) : 0;
  };

  const requestFrame = () => {
    if (!frameId) frameId = requestAnimationFrame(renderFrame);
  };

  const redraw = () => drawFrame(lastFrameTime, prefersReducedMotion.value);

  const getLastFrameTime = () => lastFrameTime;

  const handleIntersection = ([entry]) => {
    if (entry.isIntersecting === isVisible.value) return;
    isVisible.value = entry.isIntersecting;
    onVisibilityChange(entry.isIntersecting);
    if (entry.isIntersecting) requestFrame();
  };

  onMounted(() => {
    visibilityObserver = new IntersectionObserver(handleIntersection, {
      rootMargin,
    });
    visibilityObserver.observe(targetRef.value);
  });

  watch(prefersReducedMotion, () => {
    if (isVisible.value) requestFrame();
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frameId);
    visibilityObserver?.disconnect();
  });

  return {
    isVisible,
    prefersReducedMotion,
    requestFrame,
    redraw,
    getLastFrameTime,
  };
}
