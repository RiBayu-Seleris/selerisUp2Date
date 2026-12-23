<script setup>
import ArrowUpRight from "@/components/icons/ArrowUpRight.vue";
import { PARTNER_REGISTER_URL } from "@/Data/PartnershipList";

const NAMESPACE = "partnershipPage.closingCta";
const RING_RADII = [120, 190, 260];
</script>

<template>
  <section class="px-8 lg:px-6 xl:px-8" aria-labelledby="partnership-cta-title">
    <div data-aos="fade-up">
      <div
        class="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(118deg,#064A30_0%,#0A603F_50%,#0B6B45_100%)] px-6 py-14 text-center shadow-sm sm:rounded-[32px] sm:px-10 sm:py-16 lg:py-20 dark:bg-[linear-gradient(118deg,#05301F_0%,#08452D_55%,#0A5537_100%)] dark:ring-1 dark:ring-white/10"
      >
        <div
          class="pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        >
          <div
            class="absolute inset-0 bg-[radial-gradient(55%_80%_at_85%_0%,rgba(74,222,128,0.28),transparent_70%)]"
          />
          <div
            class="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1.5px)] bg-[length:22px_22px] [mask-image:radial-gradient(ellipse_45%_60%_at_15%_100%,#000_15%,transparent_75%)]"
          />
          <svg
            class="absolute -right-[140px] -top-[150px] h-[560px] w-[560px] sm:-right-[90px]"
            viewBox="0 0 560 560"
            fill="none"
          >
            <circle
              v-for="radius in RING_RADII"
              :key="radius"
              cx="280"
              cy="280"
              :r="radius"
              class="stroke-white/[0.09]"
              stroke-width="1.5"
            />
            <circle
              cx="355"
              cy="186"
              r="5"
              class="hidden fill-[#4ADE80]/70 sm:inline"
            />
          </svg>
        </div>

        <h2
          id="partnership-cta-title"
          class="mx-auto max-w-[640px] text-balance text-[length:clamp(26px,7vw,30px)] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[32px] lg:text-[38px]"
        >
          {{ $t(`${NAMESPACE}.title`) }}
        </h2>
        <p
          class="mx-auto mt-4 max-w-[560px] text-[15px] leading-[1.7] text-white/[0.88] sm:text-[17px]"
        >
          {{ $t(`${NAMESPACE}.description`) }}
        </p>

        <div class="mt-8 flex flex-col items-center gap-3.5">
          <a
            :href="PARTNER_REGISTER_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="cta-button group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-7 text-[15px] font-semibold text-[#0A5C3C] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white over-smallest:px-5 lg:h-[52px]"
          >
            {{ $t(`${NAMESPACE}.button`) }}
            <span class="sr-only">{{
              $t("partnershipPage.accessibility.newTab")
            }}</span>
            <span class="cta-arrow h-4 w-4" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </a>
          <p class="text-[13px] text-white/[0.85] sm:text-[14px]">
            {{ $t(`${NAMESPACE}.note`) }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-button,
.cta-arrow {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.cta-button {
  transition-property: transform, background-color;
}

@media (hover: hover) {
  .cta-button:hover {
    transform: translateY(-2px);
    background-color: #f0fbf4;
  }

  .cta-button:hover .cta-arrow {
    transform: translate(2px, -2px);
  }
}

.cta-button:active {
  transform: scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .cta-button,
  .cta-arrow {
    transition: none;
  }

  .cta-button:hover,
  .cta-button:hover .cta-arrow {
    transform: none;
  }
}
</style>
