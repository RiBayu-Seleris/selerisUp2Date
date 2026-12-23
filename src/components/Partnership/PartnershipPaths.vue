<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import PartnerPathCard from "@/components/Partnership/PartnerPathCard.vue";
import SectionHeading from "@/components/Partnership/SectionHeading.vue";
import { PARTNER_PATHS_SECTION_ID, partnerPaths } from "@/Data/PartnershipList";

const NAMESPACE = "partnershipPage.paths";
const STAGGER_MS = 120;

const { t, tm, rt } = useI18n();

const paths = computed(() =>
  partnerPaths.map((path, index) => {
    const base = `${NAMESPACE}.items.${path.key}`;
    return {
      ...path,
      number: String(index + 1).padStart(2, "0"),
      title: t(`${base}.title`),
      tagline: t(`${base}.tagline`),
      description: t(`${base}.description`),
      suitableFor: tm(`${base}.suitableFor`).map((audience) => rt(audience)),
      delay: index * STAGGER_MS,
    };
  }),
);
</script>

<template>
  <section
    :id="PARTNER_PATHS_SECTION_ID"
    class="scroll-mt-[104px] px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8"
    aria-labelledby="partnership-paths-title"
  >
    <div
      class="relative isolate rounded-[28px] bg-[linear-gradient(160deg,#0D3149_0%,#0A273A_52%,#071D2C_100%)] px-5 py-12 shadow-sm over-smallest:px-4 sm:rounded-[32px] sm:px-8 sm:py-16 lg:px-8 lg:py-20 xl:px-12 dark:bg-[linear-gradient(160deg,#142C3D_0%,#102332_55%,#0C1B27_100%)] dark:ring-1 dark:ring-white/10"
    >
      <div
        class="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
        aria-hidden="true"
      >
        <div
          class="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_0%,rgba(26,178,79,0.24),transparent_70%)]"
        />
        <div
          class="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1.5px)] bg-[length:22px_22px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_20%,transparent_75%)]"
        />
        <svg
          class="absolute left-1/2 top-0 h-[560px] w-[1100px] -translate-x-1/2 -translate-y-[62%]"
          viewBox="0 0 1100 560"
          fill="none"
        >
          <circle
            cx="550"
            cy="280"
            r="276"
            class="stroke-white/[0.07]"
            stroke-width="1.5"
          />
          <circle
            cx="550"
            cy="280"
            r="200"
            class="stroke-[#4ADE80]/[0.14]"
            stroke-width="1.5"
            stroke-dasharray="1 10"
            stroke-linecap="round"
          />
        </svg>
      </div>

      <SectionHeading
        heading-id="partnership-paths-title"
        :eyebrow="$t(`${NAMESPACE}.eyebrow`)"
        :title="$t(`${NAMESPACE}.title`)"
        is-inverse
      />

      <ul class="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-x-6">
        <PartnerPathCard v-for="path in paths" :key="path.key" :path="path" />
      </ul>
    </div>
  </section>
</template>
