import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { usePrefersReducedMotion } from "@/composables/usePrefersReducedMotion";

const READING_INTERVAL = 550;
const SUMMARY_INTERVAL = READING_INTERVAL * 2;
const HOLD_DURATION = 6000;
const VISIBILITY_THRESHOLD = 0.15;

export function useDashboardReveal(targetRef, { totalSteps, readingSteps }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const revealedCount = ref(prefersReducedMotion.value ? totalSteps : 0);
  let timerId = 0;
  let isVisible = false;
  let visibilityObserver = null;

  const delayAfter = (count) => {
    if (count === totalSteps) return HOLD_DURATION;
    return count < readingSteps ? READING_INTERVAL : SUMMARY_INTERVAL;
  };

  const revealFrom = (count = 0) => {
    clearTimeout(timerId);
    if (prefersReducedMotion.value) {
      revealedCount.value = totalSteps;
      return;
    }
    revealedCount.value = count;
    const nextCount = count === totalSteps ? 0 : count + 1;
    timerId = setTimeout(() => revealFrom(nextCount), delayAfter(count));
  };

  const handleIntersection = ([entry]) => {
    if (entry.isIntersecting === isVisible) return;
    isVisible = entry.isIntersecting;
    if (isVisible) {
      revealFrom();
      return;
    }
    clearTimeout(timerId);
  };

  onMounted(() => {
    visibilityObserver = new IntersectionObserver(handleIntersection, {
      threshold: VISIBILITY_THRESHOLD,
    });
    visibilityObserver.observe(targetRef.value);
  });

  watch(prefersReducedMotion, () => {
    if (isVisible) revealFrom();
  });

  onBeforeUnmount(() => {
    clearTimeout(timerId);
    visibilityObserver?.disconnect();
  });

  return revealedCount;
}
