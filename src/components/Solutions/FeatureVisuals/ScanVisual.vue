<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const { t, tm, rt } = useI18n();

const HEARTBEAT = "h26l5-4 5 4h8l4 5 6-30 7 38 5-13h9l6-7 7 7h26";
const BEATS_PER_LINE = 6;
const WAVE_LINES = [
  { y: 34, opacity: 1 },
  { y: 84, opacity: 0.7 },
  { y: 134, opacity: 0.4 },
].map((line) => ({
  ...line,
  path: `M-20 ${line.y}${HEARTBEAT.repeat(BEATS_PER_LINE)}`,
}));

const readings = computed(() =>
  tm(`${props.textKey}.readings`).map((reading) => ({
    label: rt(reading.label),
    value: rt(reading.value),
  })),
);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <svg
      class="scan-wave"
      viewBox="0 0 560 170"
      preserveAspectRatio="xMidYMin slice"
    >
      <path
        v-for="line in WAVE_LINES"
        :key="line.y"
        :d="line.path"
        :opacity="line.opacity"
      />
    </svg>
    <div class="scan-sweep">
      <svg
        class="scan-wave"
        viewBox="0 0 560 170"
        preserveAspectRatio="xMidYMin slice"
      >
        <path
          v-for="line in WAVE_LINES"
          :key="line.y"
          :d="line.path"
          :opacity="line.opacity"
        />
      </svg>
    </div>
    <div class="scan-window">
      <p class="scan-window-head">
        <b>{{ t(`${textKey}.title`) }}</b>
        <b>{{ t(`${textKey}.duration`) }}</b>
      </p>
      <p v-for="reading in readings" :key="reading.label">
        <span>{{ reading.label }}</span>
        <b>{{ reading.value }}</b>
      </p>
    </div>
    <div class="scan-pulse">
      <i />
      <i />
      <span>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 21C-3 11 3 3 7.500 3 10 3 12 5.500 12 5.500S14 3 16.500 3C21 3 27 11 12 21Z"
          />
        </svg>
      </span>
    </div>
  </div>
</template>

<style scoped>
.scan-wave {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 170px;
  fill: none;
  stroke: var(--faint);
  stroke-width: 1.6;
  stroke-linejoin: round;
}

.scan-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, rgba(26, 178, 79, 0.22));
  clip-path: inset(0 50% 0 0);
  animation: scan-sweep 7s ease-in-out infinite;
}

.scan-sweep .scan-wave {
  stroke: var(--green);
}

@keyframes scan-sweep {
  0%,
  100% {
    clip-path: inset(0 82% 0 0);
  }

  50% {
    clip-path: inset(0 18% 0 0);
  }
}

.scan-window {
  position: absolute;
  top: 122px;
  left: 50%;
  width: min(78%, 400px);
  transform: translateX(-50%);
  border: 1px solid var(--line);
  border-radius: 12px 12px 0 0;
  background: var(--window);
}

.scan-window p {
  display: flex;
  justify-content: space-between;
  padding: 9px 16px;
  border-top: 1px solid var(--soft);
}

.scan-window .scan-window-head {
  padding: 13px 16px;
  border-top: 0;
}

.scan-window span {
  color: var(--muted);
}

.scan-pulse {
  position: absolute;
  top: 74px;
  left: 50%;
  width: 84px;
  height: 84px;
  margin-left: -42px;
}

.scan-pulse span {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--window);
  color: var(--green);
  box-shadow: 0 8px 24px -8px rgba(20, 33, 43, 0.3);
}

.scan-pulse svg {
  width: 32px;
  height: 32px;
  animation: scan-beat 1.2s ease-in-out infinite;
}

.scan-pulse i {
  position: absolute;
  inset: -22px;
  clip-path: inset(0 0 36% 0);
  border-radius: 50%;
  background: var(--window);
  opacity: 0.45;
  animation: scan-ring 3.6s ease-in-out infinite;
}

.scan-pulse i + i {
  inset: -46px;
  clip-path: inset(0 0 47% 0);
  opacity: 0.25;
  animation-delay: 0.3s;
}

@keyframes scan-beat {
  0%,
  45%,
  100% {
    transform: scale(1);
  }

  15% {
    transform: scale(1.16);
  }

  30% {
    transform: scale(0.97);
  }
}

@keyframes scan-ring {
  50% {
    transform: scale(1.08);
  }
}

@media (max-width: 639px) {
  .scan-window {
    top: 142px;
    width: 86%;
  }

  .scan-pulse {
    top: 46px;
  }

  .scan-pulse i {
    clip-path: inset(0 0 9% 0);
  }

  .scan-pulse i + i {
    clip-path: inset(0 0 21% 0);
  }
}
</style>
