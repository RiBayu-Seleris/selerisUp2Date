<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const HUB_CENTER = 50;
const SATELLITE_POSITIONS = [
  { x: 20, y: 20 },
  { x: 80, y: 20 },
  { x: 20, y: 80 },
  { x: 80, y: 80 },
];

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const { tm, rt } = useI18n();

const satellites = computed(() =>
  tm(`${props.textKey}.satellites`).map((label, index) => ({
    label: rt(label),
    ...SATELLITE_POSITIONS[index],
  })),
);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <svg class="hub-links" viewBox="0 0 100 100" preserveAspectRatio="none">
      <template
        v-for="position in SATELLITE_POSITIONS"
        :key="`${position.x}-${position.y}`"
      >
        <line
          :x1="HUB_CENTER"
          :y1="HUB_CENTER"
          :x2="position.x"
          :y2="position.y"
        />
        <line
          class="hub-pulse"
          pathLength="100"
          :x1="position.x"
          :y1="position.y"
          :x2="HUB_CENTER"
          :y2="HUB_CENTER"
        />
      </template>
    </svg>
    <span class="hub-core">{{ $t(`${textKey}.core`) }}</span>
    <span
      v-for="satellite in satellites"
      :key="`${satellite.x}-${satellite.y}`"
      class="hub-satellite"
      :style="{ left: `${satellite.x}%`, top: `${satellite.y}%` }"
    >
      <b>{{ satellite.label }}</b>
    </span>
  </div>
</template>

<style scoped>
.hub-links {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hub-links line {
  stroke: var(--faint);
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

.hub-links .hub-pulse {
  stroke: var(--green);
  stroke-width: 2;
  stroke-dasharray: 10 90;
  animation: hub-pulse 2.6s linear infinite;
}

@keyframes hub-pulse {
  from {
    stroke-dashoffset: 100;
  }

  to {
    stroke-dashoffset: 0;
  }
}

.hub-core,
.hub-satellite {
  position: absolute;
  transform: translate(-50%, -50%);
  border: 1px solid var(--line);
  background: var(--window);
  white-space: nowrap;
}

.hub-core {
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 92px;
  height: 92px;
  border: 0;
  border-radius: 50%;
  background: var(--green);
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 0 0 10px rgba(26, 178, 79, 0.14);
}

.dark .hub-core {
  color: #0d2416;
}

.hub-satellite {
  padding: 9px 14px;
  border-radius: 10px;
}

@media (max-width: 639px) {
  .hub-core {
    width: 74px;
    height: 74px;
    font-size: 12px;
  }

  .hub-satellite {
    padding: 6px 8px;
    font-size: 11px;
  }
}
</style>
