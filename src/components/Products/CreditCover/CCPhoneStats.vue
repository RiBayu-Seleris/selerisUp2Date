<script setup>
import phone from "@/assets/Products/images/Credit-Cover/about-cc.png";

const CENTER_X = 186;
const CENTER_Y = 207;
const OUTER = 44;
const INNER = 29;

const point = (radius, degree) => {
  const radian = ((degree - 90) * Math.PI) / 180;
  const x = CENTER_X + radius * Math.cos(radian);
  const y = CENTER_Y + radius * Math.sin(radian);
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
};

const slice = (start, end) =>
  [
    `M ${point(OUTER, start)}`,
    `A ${OUTER} ${OUTER} 0 0 1 ${point(OUTER, end)}`,
    `L ${point(INNER, end)}`,
    `A ${INNER} ${INNER} 0 0 0 ${point(INNER, start)}`,
    "Z",
  ].join(" ");

const segments = [
  { color: "#2158EF", path: slice(0, 105), value: 25, x: 218, y: 193 },
  { color: "#2AB857", path: slice(105, 185), value: 2, x: 207, y: 239 },
  { color: "#FBD90D", path: slice(185, 226), value: 0, x: 170, y: 242 },
  { color: "#A54BE6", path: slice(226, 254), value: 0, x: 155, y: 228 },
  { color: "#CE2727", path: slice(254, 360), value: 3, x: 153, y: 193 },
];

const legend = [
  { key: "preferred", color: "#2158EF", y: 175 },
  { key: "standard", color: "#2AB857", y: 191 },
  { key: "substandard", color: "#FBD90D", y: 207 },
  { key: "postponed", color: "#A54BE6", y: 223 },
  { key: "declined", color: "#CE2727", y: 239 },
];
</script>

<template>
  <div class="flex flex-col items-center gap-y-3 w-full">
    <svg
      viewBox="0 0 515 516"
      class="block h-[270px] w-auto max-w-full md:h-auto md:w-full md:max-w-[515px] font-poppins"
      role="img"
      :aria-label="$t('products.creditCover.appScreen.alt')"
    >
      <image :href="phone" x="0" y="0" width="515" height="516" />

      <rect x="117" y="110" width="285" height="161" rx="10" fill="#FFFFFF" />

      <text x="136" y="136" font-size="10.4" font-weight="500" fill="#374151">
        {{ $t("products.creditCover.appScreen.title") }}
      </text>
      <text x="136" y="150.5" font-size="8.6" fill="#9CA3AF">
        {{ $t("products.creditCover.appScreen.subtitle") }}
      </text>

      <path
        v-for="segment in segments"
        :key="segment.color"
        :d="segment.path"
        :fill="segment.color"
        stroke="#FFFFFF"
        stroke-width="0.8"
      />
      <text
        v-for="segment in segments"
        :key="`value-${segment.color}`"
        :x="segment.x"
        :y="segment.y"
        font-size="5.6"
        fill="#FFFFFF"
        text-anchor="middle"
      >
        {{ segment.value }}
      </text>

      <text
        x="186"
        y="206"
        font-size="16.5"
        font-weight="600"
        fill="#374151"
        text-anchor="middle"
      >
        30
      </text>
      <text x="186" y="222" font-size="10" fill="#9CA3AF" text-anchor="middle">
        Total
      </text>

      <g v-for="item in legend" :key="item.key">
        <circle cx="280.5" :cy="item.y" r="2.6" :fill="item.color" />
        <text x="288.5" :y="item.y + 3" font-size="8.6" fill="#4B5563">
          {{ $t(`products.creditCover.appScreen.legend.${item.key}`) }}
        </text>
      </g>
    </svg>

    <p class="text-[#878787] text-[12px] lg:text-[13px] text-center">
      {{ $t("products.creditCover.appScreen.sample") }}
    </p>
  </div>
</template>
