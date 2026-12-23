<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import Checklist from "@/components/icons/Checklist.vue";
import BenefitGrowthVisual from "@/components/Partnership/BenefitGrowthVisual.vue";
import SectionHeading from "@/components/Partnership/SectionHeading.vue";
import { partnerBenefits } from "@/Data/PartnershipList";

const NAMESPACE = "partnershipPage.benefits";
const STAGGER_MS = 100;

const { t, tm, rt } = useI18n();

const benefits = computed(() =>
  partnerBenefits.map((benefit, index) => ({
    ...benefit,
    title: t(`${NAMESPACE}.items.${benefit.key}.title`),
    points: tm(`${NAMESPACE}.items.${benefit.key}.points`).map((point) =>
      rt(point),
    ),
    delay: index * STAGGER_MS,
  })),
);
</script>

<template>
  <section
    class="relative px-8 pb-24 pt-10 sm:pt-14 lg:px-6 lg:pb-32 xl:px-8"
    aria-labelledby="partnership-benefits-title"
  >
    <SectionHeading
      heading-id="partnership-benefits-title"
      :eyebrow="$t(`${NAMESPACE}.eyebrow`)"
      :title="$t(`${NAMESPACE}.title`)"
      align="start"
    />

    <ul
      class="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-12"
    >
      <li
        v-for="benefit in benefits"
        :key="benefit.key"
        data-aos="fade-up"
        :data-aos-delay="benefit.delay"
        :class="
          benefit.isFeatured
            ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2'
            : 'lg:col-span-5'
        "
      >
        <div
          class="benefit-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E3ECE8] p-6 shadow-sm transition-[border-color,transform] duration-300 sm:p-8 dark:border-white/[0.08]"
          :class="
            benefit.isFeatured
              ? 'bg-gradient-to-br from-white via-white to-[#EDF8F1] sm:grid sm:grid-cols-2 sm:items-center sm:gap-8 lg:flex lg:items-stretch dark:from-[#1D2426] dark:via-[#1D2426] dark:to-[#173026]'
              : 'bg-white dark:bg-[#1D2426]'
          "
        >
          <div class="flex flex-col">
            <span
              class="grid h-12 w-12 place-items-center rounded-2xl bg-[#E8F6EE] text-[#13924A] ring-1 ring-[#1AB24F]/10 transition-transform duration-300 group-hover:scale-[1.06] motion-reduce:transition-none dark:bg-[#3DDC84]/10 dark:text-[#4ADE80] dark:ring-[#3DDC84]/15"
              aria-hidden="true"
            >
              <span class="h-6 w-6"><component :is="benefit.icon" /></span>
            </span>
            <h3
              class="mt-5 font-semibold leading-snug text-[#0B3146] dark:text-[#F1F5F4]"
              :class="
                benefit.isFeatured
                  ? 'text-[20px] sm:text-[22px] lg:text-[24px]'
                  : 'text-[19px] sm:text-[20px]'
              "
            >
              {{ benefit.title }}
            </h3>
            <ul class="mt-4 space-y-3">
              <li
                v-for="point in benefit.points"
                :key="point"
                class="flex items-start gap-3 text-[15px] leading-[1.6] text-[#465766] dark:text-[#B5BEC2]"
              >
                <span
                  class="mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#1AB24F]/15 text-[#0E8A42] dark:bg-[#3DDC84]/15 dark:text-[#4ADE80]"
                  aria-hidden="true"
                >
                  <span class="h-3 w-3"><Checklist /></span>
                </span>
                {{ point }}
              </li>
            </ul>
          </div>

          <div
            v-if="benefit.isFeatured"
            class="mt-6 aspect-[640/240] sm:mt-0 sm:aspect-auto sm:h-[210px] lg:mt-auto lg:h-auto lg:min-h-[190px] lg:flex-1 lg:pt-8"
          >
            <BenefitGrowthVisual />
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
@media (hover: hover) {
  .benefit-card:hover {
    border-color: rgba(26, 178, 79, 0.35);
    transform: translateY(-3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .benefit-card {
    transition: none;
  }

  .benefit-card:hover {
    transform: none;
  }
}
</style>
