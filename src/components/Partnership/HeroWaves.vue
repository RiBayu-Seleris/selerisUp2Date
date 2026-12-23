<script setup>
import { WAVE_GRADIENTS } from "@/components/Partnership/themeGradients";
import ThemeGradient from "@/components/Partnership/ThemeGradient.vue";

const VIEW_BOX = "0 0 1600 320";

const HAZE =
  "M-80 170 C220 110 520 70 800 130 C1060 186 1300 120 1680 40 L1680 340 L-80 340Z";

const SILK_EDGE =
  "M-80 200 C220 140 480 110 760 160 C1000 204 1220 200 1680 96";
const SILK = `${SILK_EDGE} L1680 160 C1220 270 1000 280 760 226 C480 168 220 206 -80 262Z`;

const GREEN_EDGE =
  "M-80 252 C120 196 300 100 470 88 C590 80 660 146 756 204 C840 250 930 240 1036 210 C1196 166 1330 100 1460 64 C1540 42 1600 28 1680 14";
const GREEN_UNDER_EDGE =
  "M1680 58 C1590 80 1490 110 1396 140 C1250 186 1110 246 968 262 C868 272 806 256 748 228 C662 188 606 150 512 140 C360 126 160 226 -80 296";
const GREEN = `${GREEN_EDGE} L${GREEN_UNDER_EDGE.slice(1)}Z`;

const ACCENT =
  "M880 320 C1080 268 1290 184 1680 92 L1680 116 C1300 206 1100 290 900 336Z";

const VEIL_EDGE =
  "M-80 292 C240 250 560 286 900 288 C1200 290 1420 252 1680 236";
const VEIL = `${VEIL_EDGE} L1680 340 L-80 340Z`;
</script>

<template>
  <div class="pointer-events-none" aria-hidden="true">
    <svg
      class="absolute inset-0 h-full w-full"
      :viewBox="VIEW_BOX"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <ThemeGradient v-bind="WAVE_GRADIENTS.haze" />
      </defs>
      <path :d="HAZE" fill="url(#partnership-wave-haze)" />
    </svg>

    <svg
      class="wave-drift-slow absolute inset-y-0 -left-[4%] h-full w-[108%]"
      :viewBox="VIEW_BOX"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <ThemeGradient v-bind="WAVE_GRADIENTS.silk" />
      </defs>
      <path :d="SILK" fill="url(#partnership-wave-silk)" />
      <path
        :d="SILK_EDGE"
        vector-effect="non-scaling-stroke"
        class="stroke-white/90 dark:stroke-[#3DDC84]/20"
        stroke-width="1.4"
      />
    </svg>

    <svg
      class="wave-drift absolute inset-y-0 -left-[4%] h-full w-[108%]"
      :viewBox="VIEW_BOX"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <ThemeGradient v-bind="WAVE_GRADIENTS.green" />
        <ThemeGradient v-bind="WAVE_GRADIENTS.sheen" />
        <ThemeGradient v-bind="WAVE_GRADIENTS.accent" />
      </defs>
      <path :d="ACCENT" fill="url(#partnership-wave-accent)" />
      <path :d="GREEN" fill="url(#partnership-wave-green)" />
      <path :d="GREEN" fill="url(#partnership-wave-sheen)" />
      <path
        :d="GREEN_EDGE"
        vector-effect="non-scaling-stroke"
        class="stroke-white/80 dark:stroke-[#4ADE80]/30"
        stroke-width="1.5"
      />
      <path
        :d="GREEN_UNDER_EDGE"
        vector-effect="non-scaling-stroke"
        class="stroke-[#0F8A43]/20 dark:stroke-[#4ADE80]/10"
        stroke-width="1"
      />
    </svg>

    <svg
      class="absolute inset-0 h-full w-full"
      :viewBox="VIEW_BOX"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <ThemeGradient v-bind="WAVE_GRADIENTS.veil" />
      </defs>
      <path :d="VEIL" fill="url(#partnership-wave-veil)" />
      <path
        :d="VEIL_EDGE"
        vector-effect="non-scaling-stroke"
        class="stroke-white dark:stroke-white/[0.06]"
        stroke-width="1.2"
      />
    </svg>
  </div>
</template>

<style scoped>
.wave-drift {
  animation: wave-drift 18s ease-in-out infinite alternate;
}

.wave-drift-slow {
  animation: wave-drift-reverse 24s ease-in-out infinite alternate;
}

@keyframes wave-drift {
  from {
    transform: translate3d(-1.5%, 0, 0);
  }
  to {
    transform: translate3d(1.5%, 4px, 0);
  }
}

@keyframes wave-drift-reverse {
  from {
    transform: translate3d(1.2%, 2px, 0);
  }
  to {
    transform: translate3d(-1.2%, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wave-drift,
  .wave-drift-slow {
    animation: none;
  }
}
</style>
