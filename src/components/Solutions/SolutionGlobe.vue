<script setup>
import { ref } from "vue";
import { useAsiaGlobe } from "@/composables/useAsiaGlobe";

const props = defineProps({
  slug: { type: String, required: true },
  mode: { type: String, required: true },
  featureCount: { type: Number, default: 1 },
});

const canvasRef = ref(null);
useAsiaGlobe({ canvasRef, mode: props.mode });
</script>

<template>
  <section data-aos="fade-up" class="px-8 xls:px-8 2xls:px-0">
    <div class="globe-card">
      <canvas ref="canvasRef" class="globe-canvas" aria-hidden="true" />
      <div class="globe-copy">
        <p class="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px]">
          {{ $t("solutionPage.moreFeatures") }}
        </p>
        <h2 class="globe-title">
          {{ $t(`solutions.${slug}.moreFeatures.0.title`) }}
        </h2>
        <p class="globe-text">
          {{ $t(`solutions.${slug}.moreFeatures.0.description`) }}
        </p>
        <div v-for="index in featureCount - 1" :key="index" class="globe-next">
          <h3>{{ $t(`solutions.${slug}.moreFeatures.${index}.title`) }}</h3>
          <p class="globe-text">
            {{ $t(`solutions.${slug}.moreFeatures.${index}.description`) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.globe-card {
  display: grid;
  align-items: center;
  gap: 8px;
  padding: 16px 8px 36px;
  border: 1px solid #e3e3e3;
  border-radius: 20px;
  background: #fff;
  overflow: hidden;
}

.globe-canvas {
  display: block;
  width: 100%;
  max-width: 750px;
  aspect-ratio: 1;
  margin: 0 auto;
}

.globe-copy {
  padding: 0 16px;
}

.globe-title {
  margin: 12px 0 14px;
  color: #195279;
  font-size: 26px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.globe-text {
  max-width: 46ch;
  color: #4b5866;
  font-size: 15px;
  line-height: 1.7;
}

.globe-next {
  max-width: 46ch;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid #e3e3e3;
}

.globe-next h3 {
  margin-bottom: 8px;
  color: #195279;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.35;
}

.dark .globe-card {
  border-color: #2e3238;
  background: #1d1f23;
}

.dark .globe-title,
.dark .globe-next h3 {
  color: #fafafa;
}

.dark .globe-text {
  color: #c9d0d8;
}

.dark .globe-next {
  border-color: #343840;
}

@media (max-width: 639px) {
  .globe-next h3 {
    font-size: 18px;
  }
}

@media (min-width: 640px) {
  .globe-copy {
    padding: 0 32px;
  }

  .globe-title {
    font-size: 32px;
  }

  .globe-text {
    font-size: 17px;
  }
}

@media (min-width: 1024px) {
  .globe-card {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: 24px;
    padding: 24px;
  }

  .globe-copy {
    padding: 0 40px 0 24px;
  }

  .globe-title {
    font-size: 40px;
  }
}
</style>
