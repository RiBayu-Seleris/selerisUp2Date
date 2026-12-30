<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useLocalizedList } from "@/utils/i18nList";

const props = defineProps({
  textKey: { type: String, required: true },
  rows: { type: Array, required: true },
  revealedCount: { type: Number, required: true },
});

const { tm, rt } = useI18n();

const columns = computed(() =>
  tm(`${props.textKey}.columns`).map((column) => rt(column)),
);

const readings = useLocalizedList(
  computed(() => `${props.textKey}.rows`),
  computed(() => props.rows),
  ["label", "value", "status"],
);
</script>

<template>
  <div>
    <p class="reading-row is-head">
      <span v-for="column in columns" :key="column">{{ column }}</span>
    </p>
    <p
      v-for="(reading, index) in readings"
      :key="index"
      class="reading-row reveal-step"
      :class="{ 'is-revealed': index < revealedCount }"
    >
      <span>{{ reading.label }}</span>
      <b>{{ reading.value }}</b>
      <mark :class="{ 'is-attention': reading.tone === 'attention' }">
        {{ reading.status }}
      </mark>
    </p>
  </div>
</template>

<style scoped>
b {
  font-weight: 500;
}

.reading-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 92px 112px;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 14px;
  border-top: 1px solid var(--line);
}

.reading-row.is-head {
  border-top: 0;
  color: var(--muted);
  font-size: 12px;
}

.reading-row > :nth-child(2) {
  font-variant-numeric: tabular-nums;
}

mark {
  justify-self: start;
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--positive);
  color: var(--positive-ink);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

mark.is-attention {
  background: var(--caution);
  color: var(--caution-ink);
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

@media (max-width: 639px) {
  .reading-row {
    grid-template-columns: minmax(0, 1fr) 56px 88px;
    gap: 6px;
    padding: 4px 10px;
    font-size: 12px;
    line-height: 1.35;
  }

  mark {
    padding: 3px 7px;
    font-size: 11px;
  }
}

@media (min-width: 640px) {
  .reading-row {
    grid-template-columns: minmax(0, 1fr) 120px 130px;
    min-height: 46px;
  }
}
</style>
