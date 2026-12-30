<script setup>
import FeaturePanel from "@/components/Solutions/FeatureVisuals/FeaturePanel.vue";

const GAUGE_ARC = "M20 130a110 110 0 0 1 220 0";

defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <FeaturePanel :title="$t(`${textKey}.title`)" :note="$t(`${textKey}.note`)">
      <svg class="gauge-arc" viewBox="0 0 260 142">
        <path class="gauge-rail" :d="GAUGE_ARC" />
        <path
          class="gauge-fill"
          pathLength="100"
          :style="{ '--gauge-share': feature.share }"
          :d="GAUGE_ARC"
        />
      </svg>
      <p class="gauge-value">{{ $t(`${textKey}.value`) }}</p>
      <p class="gauge-unit">{{ $t(`${textKey}.unit`) }}</p>
      <p class="gauge-foot">
        <span>{{ $t(`${textKey}.footLabel`) }}</span>
        <b>{{ $t(`${textKey}.footValue`) }}</b>
      </p>
    </FeaturePanel>
  </div>
</template>

<style scoped>
.gauge-arc {
  width: 260px;
  max-width: 100%;
  margin: 6px auto 0;
  fill: none;
  stroke-width: 12;
  stroke-linecap: round;
}

.gauge-rail {
  stroke: var(--soft);
}

.gauge-fill {
  stroke: var(--green);
  stroke-dasharray: var(--gauge-share) 100;
  animation: gauge-fill 7s cubic-bezier(0.2, 0.7, 0.2, 1) infinite;
}

@keyframes gauge-fill {
  0% {
    stroke-dasharray: 0 100;
    opacity: 1;
  }

  24%,
  90% {
    stroke-dasharray: var(--gauge-share) 100;
    opacity: 1;
  }

  100% {
    stroke-dasharray: var(--gauge-share) 100;
    opacity: 0;
  }
}

.gauge-value {
  margin-top: -74px;
  text-align: center;
  font-size: 38px;
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.gauge-unit {
  color: var(--muted);
  text-align: center;
}

.gauge-foot {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--soft);
}

.gauge-foot b {
  flex: none;
  white-space: nowrap;
}
</style>
