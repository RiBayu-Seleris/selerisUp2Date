<script setup>
import { useI18n } from "vue-i18n";

defineProps({
  typedQuestion: { type: String, required: true },
  answer: { type: String, required: true },
  isAnswerShown: { type: Boolean, required: true },
  isSending: { type: Boolean, required: true },
});

const emit = defineEmits(["send"]);
const { t } = useI18n();
</script>

<template>
  <div class="ask-box">
    <p class="ask-question">
      <span>{{ typedQuestion }}</span><i aria-hidden="true" />
    </p>
    <p class="ask-answer" :class="{ 'is-shown': isAnswerShown }">
      {{ answer }}
    </p>
    <div class="ask-bar">
      <span class="ask-chip">
        {{ t("solutionPage.showcase.assistant") }}
      </span>
      <button
        type="button"
        class="ask-send"
        :class="{ 'is-sending': isSending }"
        :aria-label="t('solutionPage.showcase.sendQuestion')"
        @click="emit('send')"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 4 20 12 5 20 8 12ZM8 12H13" />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.ask-box {
  display: flex;
  flex-direction: column;
  min-height: 176px;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.ask-question {
  min-height: 26px;
  color: #14212b;
  font-size: 16px;
  line-height: 1.6;
}

.ask-question i {
  display: inline-block;
  width: 2px;
  height: 1.1em;
  margin-left: 2px;
  background: #15803d;
  vertical-align: -0.18em;
  animation: ask-caret 1s steps(1) infinite;
}

.ask-answer {
  margin-top: 6px;
  color: #5b6675;
  font-size: 14px;
  line-height: 1.6;
  opacity: 0;
  transform: translateY(6px);
}

.ask-answer.is-shown {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.ask-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 14px;
}

.ask-chip {
  padding: 5px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  background: #f9fafb;
  color: #374151;
  font-size: 13px;
  font-weight: 500;
}

.ask-send {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #195279;
  color: #fff;
  transition:
    transform 0.15s ease,
    background-color 0.15s ease;
}

.ask-send svg {
  width: 18px;
  height: 18px;
}

.ask-send:hover,
.ask-send.is-sending {
  background: #15803d;
}

.ask-send.is-sending {
  transform: scale(0.92);
}

.ask-send:focus-visible {
  outline: 2px solid #15803d;
  outline-offset: 3px;
}

@keyframes ask-caret {
  50% {
    opacity: 0;
  }
}

.dark .ask-box {
  border-color: #343840;
}

.dark .ask-question {
  color: #fafafa;
}

.dark .ask-answer {
  color: #a6afbb;
}

.dark .ask-chip {
  border-color: #343840;
  background: #26292f;
  color: #e8ecf3;
}

.dark .ask-send {
  background: #fafafa;
  color: #14212b;
}

.dark .ask-send:hover,
.dark .ask-send.is-sending {
  background: #1a9a47;
  color: #fff;
}

@media (max-width: 639px) {
  .ask-box {
    min-height: 216px;
    padding: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ask-question i {
    animation: none;
  }

  .ask-answer.is-shown,
  .ask-send {
    transition: none;
  }
}
</style>
