<script setup>
import { ref } from "vue";
import { useCtaMosaic } from "@/composables/useCtaMosaic";

defineProps({
  slug: { type: String, required: true },
});

const panelRef = ref(null);
const canvasRef = ref(null);
const copyRef = ref(null);
const { triggerWave } = useCtaMosaic({ panelRef, canvasRef, copyRef });
</script>

<template>
  <section data-aos="fade-up" class="px-8 xls:px-8 2xls:px-0">
    <div ref="panelRef" class="cta-panel">
      <canvas ref="canvasRef" class="cta-canvas" aria-hidden="true" />
      <div ref="copyRef" class="cta-copy">
        <h2 class="cta-title">{{ $t(`solutions.${slug}.cta.title`) }}</h2>
        <p class="cta-text">{{ $t(`solutions.${slug}.cta.subtitle`) }}</p>
        <router-link
          to="/book-a-demo"
          class="cta-button"
          @pointerenter="triggerWave"
        >
          {{ $t(`solutions.${slug}.cta.buttonText`) }}
        </router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding: 36px 24px clamp(130px, calc(50vw - 22px), 370px);
  border-radius: 24px;
  background: #1ab24f;
  color: #fff;
  overflow: hidden;
}

.cta-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.cta-copy {
  position: relative;
}

.cta-title {
  max-width: 20ch;
  font-size: 28px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.cta-text {
  max-width: 46ch;
  margin-top: 18px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
}

.cta-button {
  margin-top: 28px;
  display: inline-flex;
  align-items: center;
  height: 54px;
  padding: 0 30px;
  border-radius: 28px;
  background: #195279;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
  transition: transform 0.15s ease;
}

.cta-button:hover {
  transform: translateY(-2px);
}

.cta-button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

@media (min-width: 1024px) {
  .cta-panel {
    grid-template-columns: minmax(0, 1fr) minmax(0, 560px);
    align-items: center;
    gap: 48px;
    min-height: 380px;
    padding: 64px 48px 64px 64px;
  }

  .cta-title {
    font-size: 40px;
  }

  .cta-text {
    font-size: 16px;
  }
}
</style>
