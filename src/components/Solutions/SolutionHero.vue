<script setup>
import { ref } from "vue";
import { useHeroRibbon } from "@/composables/useHeroRibbon";

defineProps({
  slug: { type: String, required: true },
});

const sectionRef = ref(null);
const canvasRef = ref(null);
const copyRef = ref(null);
const titleRef = ref(null);
const artRef = ref(null);

useHeroRibbon({ sectionRef, canvasRef, copyRef, titleRef, artRef });
</script>

<template>
  <section ref="sectionRef" class="solution-hero">
    <canvas ref="canvasRef" class="hero-canvas" aria-hidden="true" />
    <div ref="copyRef" class="hero-copy">
      <h1 ref="titleRef" class="hero-title">
        <span>{{ $t(`solutions.${slug}.showcase.heroTitle.lead`) }}</span>
        <span> {{ $t(`solutions.${slug}.showcase.heroTitle.main`) }}</span>
      </h1>
      <p class="hero-subtitle">"{{ $t(`solutions.${slug}.hero.subtitle`) }}"</p>
      <router-link to="/book-a-demo" class="hero-button">
        {{ $t(`solutions.${slug}.cta.buttonText`) }}
      </router-link>
    </div>
    <div ref="artRef" class="hero-art" aria-hidden="true" />
  </section>
</template>

<style scoped>
.solution-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100vw;
  min-height: max(100svh, 680px);
  margin-left: calc(50% - 50vw);
  overflow: hidden;
}

.hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.hero-copy {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 96px 24px 80px;
  text-align: center;
}

.hero-title {
  color: #195279;
  font-size: clamp(30px, 3.6vw, 60px);
  font-weight: 500;
  line-height: 1.16;
  letter-spacing: -0.025em;
}

.hero-title span {
  display: block;
}

.hero-title span:first-child {
  color: #8f9aa8;
}

.hero-subtitle {
  max-width: 23em;
  margin-top: 20px;
  color: #5c6778;
  font-size: 16px;
  line-height: 1.55;
  text-wrap: balance;
}

.hero-button {
  position: relative;
  margin-top: 32px;
  padding: 12px 28px;
  border-radius: 999px;
  background: #195279;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  transition: transform 0.2s ease;
}

.hero-button:hover {
  transform: translateY(-2px);
}

.hero-button:focus-visible {
  outline: 2px solid #1ab24f;
  outline-offset: 4px;
}

.hero-art {
  display: none;
}

.dark .hero-title {
  color: #fafafa;
}

.dark .hero-subtitle {
  color: #b4bcc8;
}

.dark .hero-button {
  background: #fafafa;
  color: #14212b;
}

@media (max-width: 1023px) {
  .hero-copy {
    flex: none;
    padding: 128px 24px 24px;
  }

  .hero-title {
    font-size: clamp(30px, 6.4vw, 52px);
  }

  .hero-art {
    display: block;
    flex: 1;
    min-height: min(92vw, 460px);
    margin: 12px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-button {
    transition: none;
  }
}
</style>
