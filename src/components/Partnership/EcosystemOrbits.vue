<script setup>
import {
  DOTTED_ORBIT_RADIUS,
  HALO_RADIUS,
  ORBIT_CENTER,
  ORBIT_NODE_ANGLES,
  ORBIT_RADII,
  VIEW_BOX,
  pointOnCircle,
  toPercentX,
  toPercentY,
} from "@/components/Partnership/ecosystemLayout";

const orbitNodes = ORBIT_NODE_ANGLES.map((angle) =>
  pointOnCircle(ORBIT_CENTER, DOTTED_ORBIT_RADIUS, angle),
);

const spinOrigin = {
  transformOrigin: `${toPercentX(ORBIT_CENTER.x)} ${toPercentY(ORBIT_CENTER.y)}`,
};
</script>

<template>
  <div class="pointer-events-none absolute inset-0">
    <svg
      class="absolute inset-0 h-full w-full overflow-visible"
      :viewBox="VIEW_BOX"
      fill="none"
    >
      <defs>
        <radialGradient id="partnership-orbit-halo">
          <stop
            offset="0"
            class="[stop-color:#FFFFFF] [stop-opacity:0.95] dark:[stop-color:#1AB24F] dark:[stop-opacity:0.16]"
          />
          <stop
            offset="0.62"
            class="[stop-color:#F2FAF6] [stop-opacity:0.6] dark:[stop-color:#1AB24F] dark:[stop-opacity:0.06]"
          />
          <stop
            offset="1"
            class="[stop-color:#EAF6F0] [stop-opacity:0] dark:[stop-color:#1AB24F] dark:[stop-opacity:0]"
          />
        </radialGradient>
      </defs>

      <circle
        :cx="ORBIT_CENTER.x"
        :cy="ORBIT_CENTER.y"
        :r="HALO_RADIUS"
        fill="url(#partnership-orbit-halo)"
      />
      <circle
        v-for="radius in ORBIT_RADII"
        :key="radius"
        :cx="ORBIT_CENTER.x"
        :cy="ORBIT_CENTER.y"
        :r="radius"
        class="stroke-white dark:stroke-white/[0.07]"
        stroke-width="1.6"
      />
      <circle
        v-for="radius in ORBIT_RADII"
        :key="`tint-${radius}`"
        :cx="ORBIT_CENTER.x"
        :cy="ORBIT_CENTER.y"
        :r="radius + 1.6"
        class="stroke-[#1AB24F]/[0.12] dark:stroke-transparent"
        stroke-width="0.8"
      />
    </svg>

    <svg
      class="orbit-spin absolute inset-0 h-full w-full overflow-visible"
      :style="spinOrigin"
      :viewBox="VIEW_BOX"
      fill="none"
    >
      <circle
        :cx="ORBIT_CENTER.x"
        :cy="ORBIT_CENTER.y"
        :r="DOTTED_ORBIT_RADIUS"
        class="stroke-[#1AB24F]/50 dark:stroke-[#3DDC84]/40"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-dasharray="0.1 9"
      />
      <g v-for="(node, index) in orbitNodes" :key="index">
        <circle
          :cx="node.x"
          :cy="node.y"
          r="9"
          class="fill-[#4ADE80]/25 dark:fill-[#4ADE80]/20"
        />
        <circle
          :cx="node.x"
          :cy="node.y"
          r="4"
          class="fill-[#E9FFF1] stroke-[#22C55E] dark:fill-[#BBF7D0]"
          stroke-width="1.6"
        />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.orbit-spin {
  animation: orbit-spin 140s linear infinite;
}

@keyframes orbit-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-spin {
    animation: none;
  }
}
</style>
