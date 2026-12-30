<script setup>
import { useI18n } from "vue-i18n";

defineProps({
  textKey: { type: String, required: true },
  scorePercent: { type: Number, required: true },
  isScoreRevealed: { type: Boolean, required: true },
  isVerdictRevealed: { type: Boolean, required: true },
});

const { t } = useI18n();
</script>

<template>
  <div class="summary">
    <div class="reveal-step" :class="{ 'is-revealed': isScoreRevealed }">
      <p class="muted">{{ t(`${textKey}.score.label`) }}</p>
      <b>{{ t(`${textKey}.score.value`) }}</b>
      <div class="meter">
        <em :style="{ width: `${scorePercent}%` }" />
      </div>
    </div>
    <div class="reveal-step" :class="{ 'is-revealed': isVerdictRevealed }">
      <p class="muted">{{ t(`${textKey}.verdict.label`) }}</p>
      <b>{{ t(`${textKey}.verdict.value`) }}</b>
    </div>
  </div>
</template>

<style scoped>
.summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: var(--soft);
}

.summary > div {
  padding: 14px;
}

.summary > div + div {
  border-left: 1px solid var(--line);
}

.summary b {
  display: block;
  margin-top: 2px;
  font-size: 18px;
  font-weight: 500;
}

.muted {
  color: var(--muted);
}

.meter {
  height: 6px;
  margin-top: 10px;
  border-radius: 3px;
  background: var(--line);
  overflow: hidden;
}

.meter em {
  display: block;
  height: 100%;
  border-radius: 3px;
  background: var(--figure);
  transform: scaleX(0);
  transform-origin: left;
}

.reveal-step > * {
  opacity: 0;
  transform: translateY(5px);
}

.reveal-step.is-revealed > * {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.35s ease,
    transform 0.35s ease;
}

.is-revealed .meter em {
  transform: none;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) 0.15s;
}

@media (max-width: 639px) {
  .summary b {
    font-size: 16px;
  }
}
</style>
