<script setup>
defineProps({
  variant: { type: String, required: true },
});

const BAR_HEIGHTS = [16, 24, 33, 42, 54, 70];
const BAR_WIDTH = 9;
const BAR_GAP = 5.5;
const BAR_START_X = 30;
const BAR_BASELINE_Y = 104;
const BAR_GRID_LINES = [44, 64, 84];

const bars = BAR_HEIGHTS.map((height, index) => ({
  x: BAR_START_X + index * (BAR_WIDTH + BAR_GAP),
  y: BAR_BASELINE_Y - height,
  height,
}));

const TREND_POINTS = [
  [18, 86],
  [42, 70],
  [62, 77],
  [88, 52],
  [110, 58],
  [138, 32],
];
const TREND_FLOOR_Y = 96;
const trendLine = TREND_POINTS.map(([x, y]) => `${x},${y}`).join(" ");
const trendArea = `M${TREND_POINTS.map(([x, y]) => `${x} ${y}`).join(" L")} L${TREND_POINTS.at(-1)[0]} ${TREND_FLOOR_Y} L${TREND_POINTS[0][0]} ${TREND_FLOOR_Y}Z`;

const DONUT = { x: 58, y: 76, radius: 31, strokeWidth: 14, gap: 2.5 };
const DONUT_SEGMENTS = [
  { share: 0.46, className: "stroke-[#1DB954] dark:stroke-[#3DDC84]" },
  { share: 0.26, className: "stroke-[#5FD48F] dark:stroke-[#2AA75C]" },
  { share: 0.16, className: "stroke-[#A8E9C2] dark:stroke-[#1C7A45]" },
];
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT.radius;

const donutSegments = DONUT_SEGMENTS.reduce(
  ({ list, consumed }, segment) => {
    const length = segment.share * DONUT_CIRCUMFERENCE;
    list.push({
      className: segment.className,
      dashArray: `${length - DONUT.gap} ${DONUT_CIRCUMFERENCE}`,
      dashOffset: -consumed,
    });
    return { list, consumed: consumed + length };
  },
  { list: [], consumed: 0 },
).list;

const LEGEND_LINES = [
  { y: 42, width: 50, height: 10 },
  { y: 66, width: 46, height: 5 },
  { y: 80, width: 38, height: 5 },
  { y: 94, width: 44, height: 5 },
  { y: 108, width: 30, height: 5 },
];
</script>

<template>
  <div class="relative h-full w-full">
    <span
      class="absolute inset-0 translate-x-[3px] translate-y-[4px] rounded-[clamp(10px,1.8cqw,16px)] bg-[#9ED6C8]/50 dark:bg-[#3DDC84]/[0.12]"
      aria-hidden="true"
    />
    <div
      class="relative h-full w-full overflow-hidden rounded-[clamp(10px,1.8cqw,16px)] border border-white/90 bg-gradient-to-br from-[#EEF8F8]/95 via-[#D4ECE9]/85 to-[#B5DDD5]/80 shadow-sm dark:border-white/10 dark:from-white/[0.10] dark:via-white/[0.05] dark:to-[#3DDC84]/[0.08]"
    >
      <span
        class="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent dark:from-white/[0.06]"
        aria-hidden="true"
      />

      <svg
        v-if="variant === 'bar'"
        class="relative h-full w-full"
        viewBox="0 0 128 132"
        fill="none"
      >
        <path
          d="M22 24V104H112"
          class="stroke-white dark:stroke-white/25"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <path
          v-for="lineY in BAR_GRID_LINES"
          :key="lineY"
          :d="`M27 ${lineY}H112`"
          class="stroke-white/70 dark:stroke-white/10"
          stroke-width="1"
          stroke-dasharray="3 4"
        />
        <rect
          v-for="bar in bars"
          :key="bar.x"
          :x="bar.x"
          :y="bar.y"
          :width="BAR_WIDTH"
          :height="bar.height"
          rx="2"
          class="fill-white/85 dark:fill-[#4ADE80]/45"
        />
      </svg>

      <svg
        v-else-if="variant === 'line'"
        class="relative h-full w-full"
        viewBox="0 0 158 112"
        fill="none"
      >
        <rect
          x="94"
          y="16"
          width="46"
          height="8"
          rx="4"
          class="fill-white/90 dark:fill-white/20"
        />
        <path
          :d="trendArea"
          class="fill-[#22C55E]/[0.12] dark:fill-[#3DDC84]/10"
        />
        <polyline
          :points="trendLine"
          class="stroke-[#26B562] dark:stroke-[#4ADE80]"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle
          v-for="[pointX, pointY] in TREND_POINTS"
          :key="pointX"
          :cx="pointX"
          :cy="pointY"
          r="2.6"
          class="fill-white stroke-[#26B562] dark:fill-[#1F2A29] dark:stroke-[#4ADE80]"
          stroke-width="1.4"
        />
      </svg>

      <svg
        v-else
        class="relative h-full w-full"
        viewBox="0 0 178 150"
        fill="none"
      >
        <circle
          :cx="DONUT.x"
          :cy="DONUT.y"
          :r="DONUT.radius"
          class="stroke-white/70 dark:stroke-white/10"
          :stroke-width="DONUT.strokeWidth"
        />
        <circle
          v-for="(segment, index) in donutSegments"
          :key="index"
          :cx="DONUT.x"
          :cy="DONUT.y"
          :r="DONUT.radius"
          :class="segment.className"
          :stroke-width="DONUT.strokeWidth"
          :stroke-dasharray="segment.dashArray"
          :stroke-dashoffset="segment.dashOffset"
          :transform="`rotate(-90 ${DONUT.x} ${DONUT.y})`"
        />
        <rect
          v-for="line in LEGEND_LINES"
          :key="line.y"
          x="110"
          :y="line.y"
          :width="line.width"
          :height="line.height"
          :rx="line.height / 2"
          class="fill-white/90 dark:fill-white/20"
        />
      </svg>
    </div>
  </div>
</template>
