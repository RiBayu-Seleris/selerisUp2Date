<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useBenefitScenes } from "@/composables/useBenefitScenes";

const props = defineProps({
  slug: { type: String, required: true },
  scenes: { type: Array, required: true },
});

const { tm, rt } = useI18n();
const boardRef = ref(null);
const { isWaitingForReveal } = useBenefitScenes(boardRef);

const cardTitles = computed(() =>
  tm(`solutions.${props.slug}.showcase.benefitTitles`).map((title) =>
    rt(title),
  ),
);
</script>

<template>
  <section class="px-8 xls:px-8 2xls:px-0">
    <div
      ref="boardRef"
      class="benefits-board"
      :class="{ 'is-waiting': isWaitingForReveal }"
    >
      <div class="benefits-head">
        <h2 class="benefits-title">
          {{ $t("solutionPage.businessBenefitsSubtitle") }}
        </h2>
        <p class="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px]">
          {{ $t("solutionPage.businessBenefitsTitle") }}
        </p>
      </div>
      <div class="benefits-grid">
        <article
          v-for="(scene, index) in scenes"
          :key="index"
          class="benefit-card"
        >
          <canvas :data-scene="scene" aria-hidden="true" />
          <h3>{{ cardTitles[index] }}</h3>
          <p>{{ $t(`solutions.${slug}.businessBenefits.${index}.label`) }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.benefits-board {
  --grid-line: rgba(20, 33, 43, 0.045);
  padding: 32px 16px 16px;
  border-radius: 20px;
  background-color: #eff0f1;
  background-image:
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px),
    linear-gradient(var(--grid-line) 1px, transparent 1px);
  background-size: 96px 96px;
  background-position: center top;
}

.benefits-head {
  display: flex;
  flex-direction: column-reverse;
  gap: 10px;
  padding: 0 8px;
  margin-bottom: 28px;
}

.benefits-title {
  max-width: 12ch;
  color: #14212b;
  font-size: 30px;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.035em;
}

.benefits-grid {
  display: grid;
  gap: 12px;
}

.benefit-card {
  padding: 20px 20px 26px;
  border-radius: 12px;
  background: #fff;
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.benefit-card canvas {
  display: block;
  width: 100%;
  max-width: 260px;
  aspect-ratio: 1;
  margin: 0 auto 20px;
}

.benefit-card h3 {
  margin-bottom: 8px;
  color: #14212b;
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.benefit-card p {
  color: #5b6675;
  font-size: 14px;
  line-height: 1.6;
}

.benefit-card:nth-child(2) {
  transition-delay: 0.1s;
}

.benefit-card:nth-child(3) {
  transition-delay: 0.2s;
}

.benefit-card:nth-child(4) {
  transition-delay: 0.3s;
}

.benefits-board.is-waiting .benefit-card {
  opacity: 0;
  transform: translateY(28px);
}

.dark .benefits-board {
  --grid-line: rgba(255, 255, 255, 0.035);
  background-color: #121315;
}

.dark .benefits-title,
.dark .benefit-card h3 {
  color: #fafafa;
}

.dark .benefit-card {
  background: #1d1f23;
}

.dark .benefit-card p {
  color: #a6afbb;
}

@media (min-width: 600px) {
  .benefits-board {
    padding: 48px 32px 32px;
  }

  .benefits-head {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    padding: 0;
    margin-bottom: 40px;
  }

  .benefits-title {
    font-size: 44px;
  }

  .benefits-grid {
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
}

@media (min-width: 1100px) {
  .benefits-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .benefit-card {
    transition: none;
  }
}
</style>
