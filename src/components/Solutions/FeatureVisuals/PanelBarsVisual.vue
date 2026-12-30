<script setup>
import { computed } from "vue";
import { useLocalizedList } from "@/utils/i18nList";

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const bars = useLocalizedList(
  computed(() => `${props.textKey}.bars`),
  computed(() => props.feature.bars),
  ["label", "value"],
);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <div class="bars-panel">
      <p class="bars-head">
        <b>{{ $t(`${textKey}.title`) }}</b>
        <span>{{ $t(`${textKey}.note`) }}</span>
      </p>
      <div
        v-for="(bar, index) in bars"
        :key="index"
        class="bar-row"
        :class="{ 'is-highlighted': bar.isHighlighted }"
        :style="{ '--bar-index': index }"
      >
        <p>
          <span>{{ bar.label }}</span>
          <b>{{ bar.value }}</b>
        </p>
        <u><em :style="{ width: `${bar.share}%` }" /></u>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bars-panel {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(88%, 440px);
  padding: 18px 20px;
  transform: translate(-50%, -50%);
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--window);
}

.bars-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.bars-head span {
  flex: none;
  color: var(--muted);
  white-space: nowrap;
}

.bar-row {
  margin-top: 16px;
}

.bar-row p {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.bar-row u {
  display: block;
  height: 10px;
  border-radius: 5px;
  background: var(--soft);
  overflow: hidden;
}

.bar-row em {
  display: block;
  height: 100%;
  border-radius: 5px;
  background: var(--navy);
  transform-origin: left;
  animation: bar-fill 7s cubic-bezier(0.2, 0.7, 0.2, 1) infinite;
  animation-delay: calc(var(--bar-index) * 0.25s);
}

.bar-row.is-highlighted em {
  background: var(--green);
}

@keyframes bar-fill {
  0% {
    transform: scaleX(0);
  }

  22%,
  90% {
    transform: scaleX(1);
    opacity: 1;
  }

  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}

@media (max-width: 639px) {
  .bars-panel {
    width: 92%;
    padding: 14px;
  }
}
</style>
