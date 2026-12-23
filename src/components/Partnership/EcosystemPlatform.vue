<script setup>
import DarkLogo from "@/assets/images/partnership/seleris-logo-platform-dark.webp";
import LightLogo from "@/assets/images/partnership/seleris-logo-platform.webp";
import {
  PLATFORM,
  PLATFORM_BASE_Y,
  VIEW_BOX,
  toPercentX,
  toPercentY,
} from "@/components/Partnership/ecosystemLayout";
import { createRoundedDiamond } from "@/components/Partnership/roundedDiamond";
import { PLATFORM_GRADIENTS } from "@/components/Partnership/themeGradients";
import ThemeGradient from "@/components/Partnership/ThemeGradient.vue";

defineProps({
  isHighlighted: { type: Boolean, default: false },
});

const BEVEL_INSET = 10;
const LOGO_WIDTH = 168;
const LOGO_HEIGHT = 52;
const LOGO_LIFT = 3;
const GROUND_GLOW_RISE = 6;

const diamond = createRoundedDiamond(PLATFORM);
const bevel = createRoundedDiamond({
  ...PLATFORM,
  halfWidth: PLATFORM.halfWidth - BEVEL_INSET,
  halfHeight:
    PLATFORM.halfHeight -
    BEVEL_INSET * (PLATFORM.halfHeight / PLATFORM.halfWidth),
});

const shapes = {
  face: diamond.outline(),
  bevel: bevel.outline(),
  glassSide: diamond.side(0, PLATFORM.glassDepth),
  bodySide: diamond.side(PLATFORM.glassDepth, PLATFORM.bodyDepth),
  baseSide: diamond.side(PLATFORM.bodyDepth, PLATFORM.thickness),
  upperSeam: diamond.frontEdge(PLATFORM.glassDepth),
  lowerSeam: diamond.frontEdge(PLATFORM.bodyDepth),
  baseEdge: diamond.frontEdge(PLATFORM.thickness),
};

const logoBox = {
  x: PLATFORM.x - LOGO_WIDTH / 2,
  y: PLATFORM.y - LOGO_HEIGHT / 2 - LOGO_LIFT,
  width: LOGO_WIDTH,
  height: LOGO_HEIGHT,
};

const groundGlowStyle = {
  left: toPercentX(PLATFORM.x),
  top: toPercentY(PLATFORM_BASE_Y - GROUND_GLOW_RISE),
};
</script>

<template>
  <div class="pointer-events-none absolute inset-0">
    <div
      class="absolute h-[18%] w-[52%] -translate-x-1/2 -translate-y-1/2"
      :style="groundGlowStyle"
    >
      <div
        class="platform-ground-glow absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(34,197,94,0.42),rgba(34,197,94,0.14)_55%,transparent)] dark:bg-[radial-gradient(closest-side,rgba(52,211,113,0.48),rgba(34,197,94,0.16)_55%,transparent)]"
      />
      <div
        class="absolute inset-[-8%] rounded-full bg-[radial-gradient(closest-side,rgba(74,222,128,0.4),transparent)] transition-opacity duration-500 motion-reduce:transition-none"
        :class="isHighlighted ? 'opacity-100' : 'opacity-0'"
      />
    </div>

    <svg
      class="absolute inset-0 h-full w-full overflow-visible"
      :viewBox="VIEW_BOX"
      fill="none"
    >
      <defs>
        <ThemeGradient
          v-for="gradient in PLATFORM_GRADIENTS"
          :key="gradient.id"
          v-bind="gradient"
        />
        <filter
          id="partnership-platform-seam-glow"
          x="-20%"
          y="-120%"
          width="140%"
          height="340%"
          color-interpolation-filters="sRGB"
        >
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <path :d="shapes.baseSide" fill="url(#partnership-platform-base)" />
      <path
        :d="shapes.baseEdge"
        class="stroke-[#86DFA9] dark:stroke-[#1E8A4B]"
        stroke-width="1.2"
      />
      <path :d="shapes.bodySide" fill="url(#partnership-platform-body)" />
      <path :d="shapes.glassSide" fill="url(#partnership-platform-glass)" />
      <g filter="url(#partnership-platform-seam-glow)">
        <path :d="shapes.upperSeam" stroke="#4ADE80" stroke-width="5" />
        <path
          :d="shapes.lowerSeam"
          stroke="#22C55E"
          stroke-width="4"
          opacity="0.75"
        />
      </g>
      <path
        :d="shapes.upperSeam"
        class="stroke-[#F0FFF5] dark:stroke-[#B9F8CF]"
        stroke-width="1.6"
      />
      <path
        :d="shapes.lowerSeam"
        class="stroke-[#CBFADB] dark:stroke-[#4ADE80]"
        stroke-width="1.1"
      />
      <path :d="shapes.face" fill="url(#partnership-platform-face)" />
      <path :d="shapes.face" fill="url(#partnership-platform-shade)" />
      <path :d="shapes.face" fill="url(#partnership-platform-sheen)" />
      <path
        :d="shapes.bevel"
        class="stroke-white dark:stroke-white/[0.08]"
        stroke-width="1.2"
      />
      <path
        :d="shapes.face"
        stroke="url(#partnership-platform-rim)"
        stroke-width="1.6"
      />
      <image
        :href="LightLogo"
        v-bind="logoBox"
        preserveAspectRatio="xMidYMid meet"
        class="dark:hidden"
      />
      <image
        :href="DarkLogo"
        v-bind="logoBox"
        preserveAspectRatio="xMidYMid meet"
        class="hidden dark:inline"
      />
    </svg>
  </div>
</template>

<style scoped>
.platform-ground-glow {
  animation: platform-glow-breathe 5.5s ease-in-out infinite alternate;
}

@keyframes platform-glow-breathe {
  from {
    opacity: 0.68;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .platform-ground-glow {
    animation: none;
  }
}
</style>
