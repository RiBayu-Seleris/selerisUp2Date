<script setup>
const PERSON_PATH =
  "M10 0a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM1 24c0-8 4-12 9-12s9 4 9 12Z";
const CROWD_ROWS = 5;
const CROWD_COLUMNS = 14;
const ROW_DELAY_SECONDS = 0.1;
const COLUMN_DELAY_SECONDS = 0.16;

const PERSON_DELAYS = Array.from(
  { length: CROWD_ROWS * CROWD_COLUMNS },
  (_, index) => {
    const row = Math.floor(index / CROWD_COLUMNS);
    const column = index % CROWD_COLUMNS;
    const delay = row * ROW_DELAY_SECONDS + column * COLUMN_DELAY_SECONDS;
    return Number(delay.toFixed(2));
  },
);

defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <div class="crowd-people">
      <svg
        v-for="(delay, index) in PERSON_DELAYS"
        :key="index"
        viewBox="0 0 20 24"
        :style="{ '--person-delay': delay }"
      >
        <path :d="PERSON_PATH" />
      </svg>
    </div>
    <p class="crowd-tag">
      <b>{{ $t(`${textKey}.value`) }}</b>
      <span>{{ $t(`${textKey}.label`) }}</span>
    </p>
  </div>
</template>

<style scoped>
.crowd-people {
  position: absolute;
  top: 22px;
  right: 22px;
  left: 22px;
  display: grid;
  grid-template-columns: repeat(14, 1fr);
  gap: 10px 8px;
}

.crowd-people svg {
  width: 100%;
  max-width: 20px;
  margin: 0 auto;
  fill: var(--faint);
  animation: crowd-person 7s linear infinite;
  animation-delay: calc(var(--person-delay) * 1s);
}

@keyframes crowd-person {
  0%,
  4% {
    fill: var(--faint);
  }

  9%,
  86% {
    fill: var(--green);
  }

  94%,
  100% {
    fill: var(--faint);
  }
}

.crowd-tag {
  position: absolute;
  bottom: 22px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  transform: translateX(-50%);
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--window);
  white-space: nowrap;
  box-shadow: 0 16px 32px -18px rgba(20, 33, 43, 0.4);
}

.crowd-tag span {
  color: var(--muted);
}

@media (max-width: 639px) {
  .crowd-people {
    grid-template-columns: repeat(10, 1fr);
  }

  .crowd-people svg:nth-child(n + 41) {
    display: none;
  }

  .crowd-tag {
    padding: 10px 12px;
    font-size: 12px;
  }
}
</style>
