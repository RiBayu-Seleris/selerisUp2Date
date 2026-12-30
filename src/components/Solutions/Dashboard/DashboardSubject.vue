<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  textKey: { type: String, required: true },
  readingCount: { type: Number, required: true },
  revealedCount: { type: Number, required: true },
});

const { t, tm, rt } = useI18n();

const textList = (name) =>
  computed(() => tm(`${props.textKey}.${name}`).map((message) => rt(message)));

const details = textList("details");
const steps = textList("steps");
</script>

<template>
  <div class="subject">
    <p>
      <b>{{ t(`${textKey}.subject`) }}</b>
      {{ " " }}
      <b>{{ t(`${textKey}.subjectTag`) }}</b>
    </p>
    <p class="muted">{{ details.join(" · ") }}</p>
    <p class="steps">
      <span
        v-for="(step, index) in steps"
        :key="step"
        :class="{ 'is-done': revealedCount >= readingCount + index }"
      >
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
        <b>{{ step }}</b>
      </span>
    </p>
  </div>
</template>

<style scoped>
.subject {
  padding: 12px 14px;
}

b {
  font-weight: 500;
}

.muted {
  color: var(--muted);
}

.steps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.steps span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  color: var(--muted);
  font-size: 12px;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.steps svg {
  width: 12px;
  height: 12px;
  opacity: 0.35;
}

.steps .is-done {
  border-color: transparent;
  background: var(--positive);
  color: var(--positive-ink);
}

.steps .is-done svg {
  opacity: 1;
}
</style>
