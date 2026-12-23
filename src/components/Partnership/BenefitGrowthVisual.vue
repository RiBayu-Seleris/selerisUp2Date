<script setup>
const VIEW_BOX = "0 0 640 240";
const BASELINE = 226;
const BAR_WIDTH = 34;
const BAR_HEIGHTS = [52, 74, 66, 98, 120, 142, 170];
const GRID_LINES = [64, 122, 180];
const BAR_DELAY_MS = 250;
const BAR_STAGGER_MS = 70;

const bars = BAR_HEIGHTS.map((height, index) => ({
  x: 40 + index * 88,
  y: BASELINE - height,
  height,
  delay: `${BAR_DELAY_MS + index * BAR_STAGGER_MS}ms`,
}));

const points = bars.map((bar) => ({ x: bar.x + BAR_WIDTH / 2, y: bar.y - 26 }));

const trendPath = points
  .map((point, index) => {
    if (index === 0) return `M${point.x} ${point.y}`;
    const previous = points[index - 1];
    const controlX = (previous.x + point.x) / 2;
    return `C${controlX} ${previous.y} ${controlX} ${point.y} ${point.x} ${point.y}`;
  })
  .join(" ");

const peak = points[points.length - 1];
const areaPath = `${trendPath} L${peak.x} ${BASELINE} L${points[0].x} ${BASELINE}Z`;
</script>

<template>
  <svg
    class="growth-visual h-full w-full"
    :viewBox="VIEW_BOX"
    preserveAspectRatio="xMidYMax meet"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="partnership-growth-bar" x1="0" y1="0" x2="0" y2="1">
        <stop
          offset="0"
          class="[stop-color:#BFE8CF] dark:[stop-color:#1F5A3A]"
        />
        <stop
          offset="1"
          class="[stop-color:#E9F7EF] dark:[stop-color:#16261F]"
        />
      </linearGradient>
      <linearGradient id="partnership-growth-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1AB24F" stop-opacity="0.22" />
        <stop offset="1" stop-color="#1AB24F" stop-opacity="0" />
      </linearGradient>
    </defs>

    <line
      v-for="y in GRID_LINES"
      :key="y"
      x1="16"
      x2="624"
      :y1="y"
      :y2="y"
      class="stroke-[#0B3146]/[0.07] dark:stroke-white/[0.07]"
      stroke-dasharray="4 8"
    />
    <rect
      v-for="bar in bars"
      :key="bar.x"
      class="growth-bar"
      :x="bar.x"
      :y="bar.y"
      :width="BAR_WIDTH"
      :height="bar.height"
      rx="9"
      fill="url(#partnership-growth-bar)"
      :style="{ transitionDelay: bar.delay }"
    />
    <path
      class="growth-area"
      :d="areaPath"
      fill="url(#partnership-growth-area)"
    />
    <path
      class="growth-line stroke-[#1AB24F] dark:stroke-[#3DDC84]"
      :d="trendPath"
      pathLength="100"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle
      v-for="point in points.slice(0, -1)"
      :key="point.x"
      class="growth-node fill-white stroke-[#1AB24F] dark:fill-[#1D2426] dark:stroke-[#3DDC84]"
      :cx="point.x"
      :cy="point.y"
      r="5"
      stroke-width="2.5"
    />
    <circle
      class="growth-node fill-[#1AB24F]/20"
      :cx="peak.x"
      :cy="peak.y"
      r="15"
    />
    <circle
      class="growth-node fill-[#1AB24F] stroke-white dark:fill-[#3DDC84] dark:stroke-[#1D2426]"
      :cx="peak.x"
      :cy="peak.y"
      r="7"
      stroke-width="3"
    />
  </svg>
</template>

<style scoped>
.growth-bar {
  transform: scaleY(0.35);
  transform-box: fill-box;
  transform-origin: bottom;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.growth-line {
  stroke-dasharray: 100 120;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 1.3s cubic-bezier(0.4, 0, 0.2, 1) 0.45s;
}

.growth-area,
.growth-node {
  opacity: 0;
  transition: opacity 0.6s ease 1.2s;
}

.aos-animate .growth-bar {
  transform: none;
}

.aos-animate .growth-line {
  stroke-dashoffset: 0;
}

.aos-animate .growth-area,
.aos-animate .growth-node {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .growth-bar,
  .growth-line,
  .growth-area,
  .growth-node {
    transform: none;
    stroke-dashoffset: 0;
    opacity: 1;
    transition: none;
  }
}
</style>
