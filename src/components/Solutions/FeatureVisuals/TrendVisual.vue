<script setup>
import { computed } from "vue";
import FeaturePanel from "@/components/Solutions/FeatureVisuals/FeaturePanel.vue";

const GRID_LINES = "M0 10H400M0 55H400M0 100H400M0 145H400";
const CHART_FLOOR = "V150H0Z";

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const areaPath = computed(() => `${props.feature.line}${CHART_FLOOR}`);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <FeaturePanel :title="$t(`${textKey}.title`)" :note="$t(`${textKey}.note`)">
      <svg class="trend-chart" viewBox="0 0 400 150" preserveAspectRatio="none">
        <path class="trend-grid" :d="GRID_LINES" />
        <path class="trend-area" :d="areaPath" />
        <path class="trend-baseline" :d="feature.baseline" />
        <path class="trend-line" pathLength="100" :d="feature.line" />
      </svg>
      <p class="trend-foot">
        <span>{{ $t(`${textKey}.start`) }}</span>
        <span>{{ $t(`${textKey}.end`) }}</span>
      </p>
    </FeaturePanel>
  </div>
</template>

<style scoped>
.trend-chart {
  width: 100%;
  height: 150px;
  fill: none;
  overflow: visible;
}

.trend-grid {
  stroke: var(--soft);
}

.trend-area {
  fill: var(--green);
  opacity: 0.1;
}

.trend-baseline {
  stroke: var(--faint);
  stroke-width: 1.6;
  stroke-dasharray: 4 5;
}

.trend-line {
  stroke: var(--green);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 100;
  animation: trend-draw 7s ease-in-out infinite;
}

@keyframes trend-draw {
  0% {
    stroke-dashoffset: 100;
    opacity: 1;
  }

  45%,
  90% {
    stroke-dashoffset: 0;
    opacity: 1;
  }

  100% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
}

.trend-foot {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  color: var(--muted);
  font-size: 12px;
}
</style>
