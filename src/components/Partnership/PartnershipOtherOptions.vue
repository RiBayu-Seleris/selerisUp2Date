<script setup>
import ArrowRightLine from "@/components/icons/ArrowRightLine.vue";
import SectionHeading from "@/components/Partnership/SectionHeading.vue";
import { otherPartnershipOptions } from "@/Data/PartnershipList";

const NAMESPACE = "partnershipPage.otherOpportunities";
const BASE_DELAY_MS = 100;
const STAGGER_MS = 100;

const options = otherPartnershipOptions.map((option, index) => ({
  ...option,
  delay: BASE_DELAY_MS + index * STAGGER_MS,
}));
</script>

<template>
  <section
    class="px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8"
    aria-labelledby="partnership-other-title"
  >
    <div
      class="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12"
    >
      <SectionHeading
        heading-id="partnership-other-title"
        :title="$t(`${NAMESPACE}.title`)"
        align="start"
      />

      <ul class="grid gap-4 sm:grid-cols-2">
        <li
          v-for="option in options"
          :key="option.key"
          data-aos="fade-up"
          :data-aos-delay="option.delay"
        >
          <RouterLink
            :to="option.url"
            class="option-card group flex h-full flex-col rounded-[20px] border border-[#E3ECE8] bg-white p-5 shadow-sm transition-colors duration-300 hover:border-[#1AB24F]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AB24F] sm:p-6 dark:border-white/[0.08] dark:bg-[#1D2426] dark:hover:border-[#3DDC84]/40 dark:focus-visible:outline-[#3DDC84]"
          >
            <span class="flex items-center justify-between">
              <span
                class="grid h-11 w-11 place-items-center rounded-xl bg-[#E8F6EE] text-[#13924A] transition-colors duration-300 group-hover:bg-[#13924A] group-hover:text-white dark:bg-[#3DDC84]/10 dark:text-[#4ADE80] dark:group-hover:bg-[#13924A] dark:group-hover:text-white"
                aria-hidden="true"
              >
                <span class="h-[22px] w-[22px]">
                  <component :is="option.icon" />
                </span>
              </span>
              <span
                class="option-arrow h-5 w-5 text-[#0B3146]/40 transition-[color,transform] duration-300 group-hover:text-[#13924A] dark:text-white/40 dark:group-hover:text-[#4ADE80]"
                aria-hidden="true"
              >
                <ArrowRightLine />
              </span>
            </span>
            <h3
              class="mt-4 text-[17px] font-semibold leading-snug text-[#0B3146] sm:text-[18px] dark:text-[#F1F5F4]"
            >
              {{ $t(`${NAMESPACE}.items.${option.key}.title`) }}
            </h3>
            <p
              class="mt-1.5 text-[14.5px] leading-[1.65] text-[#56636F] dark:text-[#B5B5B5]"
            >
              {{ $t(`${NAMESPACE}.items.${option.key}.description`) }}
            </p>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
@media (hover: hover) {
  .option-card:hover .option-arrow {
    transform: translateX(4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .option-card,
  .option-arrow {
    transition: none;
  }
}
</style>
