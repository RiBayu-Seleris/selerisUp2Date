import { onBeforeUnmount, onMounted, ref } from "vue";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function usePrefersReducedMotion() {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  const prefersReducedMotion = ref(mediaQuery.matches);

  const updatePreference = () => {
    prefersReducedMotion.value = mediaQuery.matches;
  };

  onMounted(() => mediaQuery.addEventListener("change", updatePreference));
  onBeforeUnmount(() =>
    mediaQuery.removeEventListener("change", updatePreference),
  );

  return prefersReducedMotion;
}
