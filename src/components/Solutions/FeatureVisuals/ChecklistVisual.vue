<script setup>
import { computed } from "vue";
import { useLocalizedList } from "@/utils/i18nList";

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const items = useLocalizedList(
  computed(() => `${props.textKey}.items`),
  computed(() => props.feature.items),
  ["label", "status"],
);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <p
      v-for="(item, index) in items"
      :key="index"
      class="checklist-item"
      :style="{ '--item-index': index }"
    >
      <span class="check-badge">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <i class="avatar" :class="`tone-${item.tone}`">{{ item.initial }}</i>
      <b>{{ item.label }}</b>
      <mark :class="`tone-${item.tone}`">{{ item.status }}</mark>
    </p>
  </div>
</template>

<style scoped>
.checklist-item {
  --offset: calc(var(--item-index) - 2);
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(88%, 440px);
  height: 46px;
  margin: -23px 0 0;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--window);
  transform: translate(-50%, calc(var(--offset) * 46px));
  opacity: 0.35;
  animation: checklist-roll 12.5s cubic-bezier(0.5, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--item-index) * -2.5s);
}

.checklist-item:nth-child(3) {
  z-index: 2;
  opacity: 1;
}

.checklist-item mark {
  margin-left: auto;
}

@keyframes checklist-roll {
  0%,
  14% {
    z-index: 0;
    transform: translate(-50%, 92px) scale(0.84);
    opacity: 0.25;
  }

  20%,
  34% {
    z-index: 1;
    transform: translate(-50%, 48px) scale(0.92);
    opacity: 0.55;
  }

  40%,
  54% {
    z-index: 2;
    transform: translate(-50%, 0) scale(1);
    opacity: 1;
  }

  60%,
  74% {
    z-index: 1;
    transform: translate(-50%, -48px) scale(0.92);
    opacity: 0.55;
  }

  80%,
  94% {
    z-index: 0;
    transform: translate(-50%, -92px) scale(0.84);
    opacity: 0.25;
  }

  97% {
    z-index: 0;
    transform: translate(-50%, -110px) scale(0.8);
    opacity: 0;
  }

  98% {
    z-index: 0;
    transform: translate(-50%, 110px) scale(0.8);
    opacity: 0;
  }

  100% {
    z-index: 0;
    transform: translate(-50%, 92px) scale(0.84);
    opacity: 0.25;
  }
}

@media (max-width: 639px) {
  .checklist-item {
    gap: 10px;
    width: 92%;
    padding: 0 10px;
    font-size: 12px;
    white-space: nowrap;
  }

  .checklist-item .avatar {
    display: none;
  }
}
</style>
