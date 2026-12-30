<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import AskChatBox from "@/components/Solutions/Ask/AskChatBox.vue";
import { useAskMosaic } from "@/composables/useAskMosaic";
import { useTypedConversation } from "@/composables/useTypedConversation";

const props = defineProps({
  slug: { type: String, required: true },
});

const { t, tm, rt } = useI18n();
const boxRef = ref(null);
const canvasRef = ref(null);

const textKey = computed(() => `solutions.${props.slug}.showcase.ask`);

const exchanges = computed(() =>
  tm(`${textKey.value}.exchanges`).map((exchange) => ({
    question: rt(exchange.question),
    answer: rt(exchange.answer),
  })),
);

const mosaic = useAskMosaic({ boxRef, canvasRef });

const { typedQuestion, answer, isAnswerShown, isSending, sendNow } =
  useTypedConversation({
    exchanges,
    isActive: mosaic.isVisible,
    prefersReducedMotion: mosaic.prefersReducedMotion,
    onSend: mosaic.triggerWave,
  });
</script>

<template>
  <section data-aos="fade-up" class="px-8 xls:px-8 2xls:px-0">
    <div ref="boxRef" class="ask-panel">
      <canvas ref="canvasRef" class="ask-canvas" aria-hidden="true" />
      <div class="ask-frame">
        <div class="ask-card">
          <p class="ask-title">{{ t(`${textKey}.title`) }}</p>
          <AskChatBox
            :typed-question="typedQuestion"
            :answer="answer"
            :is-answer-shown="isAnswerShown"
            :is-sending="isSending"
            @send="sendNow"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ask-panel {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 460px;
  padding: 48px 24px;
  border: 1px solid #e3e3e3;
  border-radius: 16px;
  background: #fff;
  overflow: hidden;
}

.ask-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.ask-frame {
  position: relative;
  width: 100%;
  max-width: 680px;
  padding: 7px;
  border: 1px solid #dfe3e6;
  border-radius: 16px;
  background: #fff;
}

.ask-card {
  padding: 16px;
  border-radius: 10px;
  background: #fff;
}

.ask-title {
  margin-bottom: 12px;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
}

.dark .ask-panel {
  border-color: #2e3238;
  background: #17181a;
}

.dark .ask-frame {
  border-color: #343840;
  background: #1d1f23;
}

.dark .ask-card {
  background: #1d1f23;
}

.dark .ask-title {
  color: #a6afbb;
}

@media (max-width: 639px) {
  .ask-panel {
    min-height: 440px;
    padding: 80px 14px;
  }

  .ask-card {
    padding: 12px;
  }
}
</style>
