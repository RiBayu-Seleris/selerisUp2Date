<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const { t, tm, rt } = useI18n();

const FORM_LINES = [
  { width: 88 },
  { width: 72, isTyping: true },
  { width: 80 },
  { width: 54 },
  { width: 84 },
  { width: 66 },
];

const steps = computed(() =>
  tm(`${props.textKey}.steps`).map((step) => ({
    title: rt(step.title),
    caption: rt(step.caption),
  })),
);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <div class="flow-form">
      <p class="flow-badge">
        <b>{{ t(`${textKey}.badge`) }}</b>
      </p>
      <i
        v-for="(line, index) in FORM_LINES"
        :key="index"
        :class="{ 'is-typing': line.isTyping }"
        :style="{ '--line-width': `${line.width}%` }"
      />
    </div>
    <ol class="flow-steps">
      <li
        v-for="(step, index) in steps"
        :key="index"
        :style="{ '--step-index': index }"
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
        <span>
          <b>{{ step.title }}</b>
          <small>{{ step.caption }}</small>
        </span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.flow-form {
  position: absolute;
  top: 20px;
  right: 20px;
  bottom: -1px;
  width: 72%;
  padding: 14px 20px;
  border: 1px solid var(--line);
  border-radius: 12px 12px 0 0;
  background: var(--window);
}

.flow-badge {
  display: inline-block;
  margin-bottom: 14px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--soft);
  color: var(--navy);
  font-size: 12px;
}

.flow-form i {
  display: block;
  width: var(--line-width);
  height: 8px;
  margin: 0 0 10px;
  border-radius: 4px;
  background: var(--soft);
}

.flow-form .is-typing {
  background: var(--green);
  opacity: 0.55;
  transform-origin: left;
  animation: flow-typing 6s ease-in-out infinite;
}

@keyframes flow-typing {
  0% {
    transform: scaleX(0);
  }

  45%,
  92% {
    transform: scaleX(1);
    opacity: 0.55;
  }

  100% {
    transform: scaleX(1);
    opacity: 0;
  }
}

.flow-steps {
  position: absolute;
  bottom: 16px;
  left: 20px;
  width: min(74%, 330px);
  margin: 0;
  padding: 6px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--window);
  box-shadow: 0 16px 32px -18px rgba(20, 33, 43, 0.4);
  list-style: none;
}

.flow-steps li {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
}

.flow-steps li::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 8px;
  background: var(--low);
  opacity: 0;
  animation: flow-step 6s linear infinite;
  animation-delay: calc(var(--step-index) * 2s);
}

.flow-steps li > * {
  position: relative;
}

.flow-steps b,
.flow-steps small {
  display: block;
}

.flow-steps small {
  color: var(--muted);
  font-size: 12px;
}

.flow-steps .check-badge {
  animation: flow-check 6s linear infinite;
  animation-delay: calc(var(--step-index) * 2s);
}

@keyframes flow-step {
  0% {
    opacity: 0;
  }

  5%,
  30% {
    opacity: 1;
  }

  36%,
  100% {
    opacity: 0;
  }
}

@keyframes flow-check {
  0% {
    transform: scale(0.6);
  }

  7% {
    transform: scale(1.2);
  }

  12%,
  100% {
    transform: scale(1);
  }
}

@media (max-width: 639px) {
  .flow-steps {
    left: 12px;
    width: 84%;
  }

  .flow-form {
    right: 12px;
  }

  .flow-steps small {
    display: none;
  }
}
</style>
