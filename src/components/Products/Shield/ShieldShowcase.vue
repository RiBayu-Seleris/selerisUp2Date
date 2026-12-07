<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import dashboard from "@/assets/Products/images/Shield/v2/dashboard.webp";
import faceScanning from "@/assets/Products/images/Shield/v2/face-scanning.webp";
import healthResult from "@/assets/Products/images/Shield/v2/health-result.webp";
import { useContentReady } from "@/components/Products/Shield/useContentReady.js";

const { t } = useI18n();
const ready = useContentReady();
const section = ref(null);
const inView = ref(false);
const revealed = computed(() => ready.value && inView.value);

let observer = null;
onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      inView.value = true;
      observer.disconnect();
    },
    { threshold: 0.2 },
  );
  observer.observe(section.value);
});

onBeforeUnmount(() => observer?.disconnect());

const images = [dashboard, faceScanning, healthResult];
const tones = ["is-mint", "is-sky", "is-ice"];

const cards = computed(() =>
  images.map((image, i) => ({
    image,
    tone: tones[i],
    title: t(`products.shield.landing.showcase.${i}.title`),
    description: t(`products.shield.landing.showcase.${i}.description`),
  })),
);
</script>

<template>
  <section
    id="about"
    ref="section"
    class="relative w-full bg-[#F8FAFC] px-8 pt-[45px] md:pt-[58px] lg:pt-[65px] pb-[52px] md:pb-[77px] scroll-mt-[90px]"
    :class="{ 'is-revealed': revealed }"
  >
    <div class="showcase-title mx-auto max-w-[1376px] text-center">
      <h2
        class="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[22px] md:text-[28px] xl:text-[32px] leading-tight text-balance"
      >
        {{ $t("products.shield.landing.showcaseTitle") }}
      </h2>
      <p
        class="mx-auto mt-[10px] md:mt-[13px] max-w-[560px] text-[#434750] text-[13px] md:text-[14px] xl:text-[15px] leading-[1.7] text-balance"
      >
        {{ $t("products.shield.landing.showcaseSubtitle") }}
      </p>
    </div>
    <div
      class="mt-[26px] md:mt-[32px] mx-auto max-w-[1376px] grid grid-cols-1 md:grid-cols-3 gap-[16px] md:gap-[13px] lg:gap-[24px]"
    >
      <div
        v-for="(card, i) in cards"
        :key="i"
        class="showcase-reveal"
        :style="{ '--reveal-delay': `${i * 450}ms` }"
      >
        <article
          class="showcase-card group relative flex flex-col h-full overflow-hidden rounded-[22px]"
          :class="card.tone"
        >
          <div
            class="px-[20px] pt-[22px] md:px-[16px] md:pt-[20px] lg:px-[26px] lg:pt-[29px]"
          >
            <h3
              class="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[21px] md:text-[19px] lg:text-[22px] xl:text-[24px] leading-tight"
            >
              {{ card.title }}
            </h3>
            <p
              class="mt-[10px] text-[#434750] text-[13px] md:text-[13px] lg:text-[14px] leading-[1.6] max-w-[275px]"
            >
              {{ card.description }}
            </p>
          </div>
          <div
            class="mt-auto pt-[26px] md:pt-[32px] lg:pt-[39px] flex justify-center"
          >
            <img
              :src="card.image"
              :alt="card.title"
              width="303"
              height="404"
              loading="lazy"
              decoding="async"
              class="showcase-card__phone block w-[194px] md:w-[85%] lg:w-[78%] max-w-[246px] h-auto"
            />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase-title {
  opacity: 0;
  transform: translate3d(0, 24px, 0);
  transition:
    opacity 0.9s ease-out,
    transform 1s cubic-bezier(0.2, 0.7, 0.1, 1);
}

.is-revealed .showcase-title {
  opacity: 1;
  transform: none;
}

.showcase-reveal {
  opacity: 0;
  transform: translate3d(0, 48px, 0) scale(0.95);
  transition:
    opacity 1.2s ease-out,
    transform 1.4s cubic-bezier(0.2, 0.7, 0.1, 1);
  transition-delay: var(--reveal-delay);
}

.is-revealed .showcase-reveal {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .showcase-title,
  .showcase-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

.showcase-card {
  border: 1px solid rgba(255, 255, 255, 0.7);
  transition:
    box-shadow 0.5s ease,
    transform 0.5s ease;
}

.showcase-card.is-mint {
  background: linear-gradient(180deg, #eefcfd 0%, #e9f8fc 100%);
}

.showcase-card.is-sky {
  background: linear-gradient(180deg, #d6f4ff 0%, #dff4fd 100%);
}

.showcase-card.is-ice {
  background: linear-gradient(180deg, #e5f6ff 0%, #eaf5fd 100%);
}

.showcase-card::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -30%;
  width: 90%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(5, 165, 244, 0.22) 0%,
    rgba(5, 165, 244, 0) 65%
  );
  transform: translateX(-50%) scale(0.85);
  opacity: 0;
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
  pointer-events: none;
}

.showcase-card__phone {
  position: relative;
  transform: translateY(10px);
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.1, 1);
  filter: drop-shadow(0 18px 24px rgba(11, 44, 93, 0.12));
}

@media (hover: hover) {
  .showcase-card:hover {
    box-shadow: 0 24px 48px -28px rgba(11, 44, 93, 0.35);
  }

  .showcase-card:hover::before {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }

  .showcase-card:hover .showcase-card__phone {
    transform: translateY(0);
  }
}
</style>
