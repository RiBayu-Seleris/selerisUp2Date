<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useLocalizedList } from "@/utils/i18nList";

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const { tm, rt } = useI18n();

const columns = computed(() =>
  tm(`${props.textKey}.columns`).map((column) => rt(column)),
);

const rows = useLocalizedList(
  computed(() => `${props.textKey}.rows`),
  computed(() => props.feature.rows),
  ["subject", "label"],
);
</script>

<template>
  <div
    class="solution-feature-visual"
    :class="{ 'is-wide': feature.isWide }"
    aria-hidden="true"
  >
    <div class="score-sheet">
      <p class="score-row is-head">
        <span v-for="column in columns" :key="column">{{ column }}</span>
      </p>
      <p
        v-for="(row, index) in rows"
        :key="index"
        class="score-row"
        :style="{ '--row-index': index, '--score-width': `${row.score}%` }"
      >
        <span>
          <i class="avatar" :class="`tone-${row.tone}`">{{ row.initial }}</i>
          <component :is="feature.isWide ? 'b' : 'span'">
            {{ row.subject }}
          </component>
        </span>
        <span class="score-value">
          <u><em /></u>
          <b>{{ row.score }}</b>
        </span>
        <span>
          <mark :class="`tone-${row.tone}`">{{ row.label }}</mark>
        </span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.score-sheet {
  position: absolute;
  top: 22px;
  left: 22px;
  width: max(100%, 500px);
  border: 1px solid var(--line);
  border-radius: 12px 0 0;
  background: var(--window);
}

.score-row {
  position: relative;
  display: grid;
  grid-template-columns: 124px 150px auto;
  align-items: center;
  gap: 16px;
  padding: 7px 16px;
  border-top: 1px solid var(--soft);
  white-space: nowrap;
  animation: score-row-highlight 10s linear infinite;
  animation-delay: calc(var(--row-index) * 2s);
}

.score-row.is-head {
  padding: 11px 16px;
  border-top: 0;
  color: var(--muted);
  font-size: 12px;
  animation: none;
}

.score-row > span:first-child {
  display: flex;
  align-items: center;
  gap: 10px;
}

.score-value {
  display: flex;
  align-items: center;
  gap: 10px;
  font-variant-numeric: tabular-nums;
}

.score-value u {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: var(--soft);
  overflow: hidden;
}

.score-value em {
  display: block;
  width: var(--score-width);
  height: 100%;
  border-radius: 3px;
  background: var(--navy);
  transform-origin: left;
  animation: score-grow 10s ease-out infinite;
  animation-delay: calc(var(--row-index) * 2s);
}

@keyframes score-row-highlight {
  0%,
  20%,
  100% {
    background: transparent;
  }

  3%,
  17% {
    background: var(--soft);
  }
}

@keyframes score-grow {
  0% {
    transform: scaleX(0);
  }

  9%,
  100% {
    transform: scaleX(1);
  }
}

@media (max-width: 639px) {
  .score-value u {
    display: none;
  }

  .score-sheet {
    left: 8px;
  }

  .score-row,
  .score-row.is-head {
    grid-template-columns: 80px 62px auto;
    gap: 8px;
    padding-inline: 10px;
  }

  .score-row.is-head {
    font-size: 11px;
  }

  .is-wide .score-row,
  .is-wide .score-row.is-head {
    grid-template-columns: 94px 74px auto;
  }

  .is-wide .score-row > span:first-child {
    gap: 6px;
  }
}
</style>
