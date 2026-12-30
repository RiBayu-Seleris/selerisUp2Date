<script setup>
const THRESHOLD_PATH = "M0 46H560";
const SIGNAL_PATH =
  "M0 108L40 98 76 112 118 92 160 104 204 88 246 98 290 78 330 84 372 58 412 34 452 22 500 30 560 18";
const ALERT_MARK = "!";

defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <svg class="alarm-chart" viewBox="0 0 560 150" preserveAspectRatio="none">
      <path class="alarm-threshold" :d="THRESHOLD_PATH" />
      <path class="alarm-signal" pathLength="100" :d="SIGNAL_PATH" />
    </svg>
    <div class="alarm-note">
      <i class="avatar tone-high">{{ ALERT_MARK }}</i>
      <span>
        <b>{{ $t(`${textKey}.title`) }}</b>
        <small>{{ $t(`${textKey}.caption`) }}</small>
      </span>
      <mark class="tone-high">{{ $t(`${textKey}.status`) }}</mark>
    </div>
  </div>
</template>

<style scoped>
.alarm-chart {
  position: absolute;
  top: 14px;
  left: 0;
  width: 100%;
  height: 150px;
  fill: none;
}

.alarm-threshold {
  stroke: #d9822b;
  stroke-width: 1.4;
  stroke-dasharray: 5 5;
}

.alarm-signal {
  stroke: var(--navy);
  stroke-width: 2.2;
  stroke-linejoin: round;
  stroke-dasharray: 100;
  animation: alarm-draw 6s linear infinite;
}

@keyframes alarm-draw {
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

.alarm-note {
  position: absolute;
  bottom: 24px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 14px;
  width: min(86%, 400px);
  margin-left: calc(min(86%, 400px) / -2);
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--window);
  box-shadow: 0 16px 32px -18px rgba(20, 33, 43, 0.4);
  animation: alarm-pop 6s ease-out infinite;
}

.alarm-note b,
.alarm-note small {
  display: block;
}

.alarm-note small {
  color: var(--muted);
  font-size: 12px;
}

.alarm-note mark {
  margin-left: auto;
}

@keyframes alarm-pop {
  0%,
  34% {
    opacity: 0;
    transform: translateY(18px);
  }

  42%,
  92% {
    opacity: 1;
    transform: none;
  }

  100% {
    opacity: 0;
    transform: none;
  }
}
</style>
