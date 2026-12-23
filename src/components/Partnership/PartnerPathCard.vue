<script setup>
import ArrowRightLine from "@/components/icons/ArrowRightLine.vue";
import Checklist from "@/components/icons/Checklist.vue";
import { PARTNER_REGISTER_URL } from "@/Data/PartnershipList";

defineProps({
  path: { type: Object, required: true },
});
</script>

<template>
  <li
    data-aos="fade-up"
    :data-aos-delay="path.delay"
    class="path-card group relative isolate flex flex-col p-6 over-smallest:p-5 sm:p-7 md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-x-10 lg:row-span-5 lg:grid-cols-1 lg:grid-rows-subgrid lg:gap-y-0 lg:p-6 xl:p-7"
  >
    <span
      class="path-surface absolute inset-0 -z-10 rounded-[24px] border border-white/10 bg-white/[0.045] group-focus-within:border-[#4ADE80]/50 dark:bg-white/[0.035]"
      aria-hidden="true"
    />
    <div class="flex flex-col lg:contents">
      <div class="flex items-center justify-between">
        <span
          class="path-icon grid h-12 w-12 place-items-center rounded-2xl bg-[#1AB24F]/15 text-[#4ADE80] ring-1 ring-[#4ADE80]/20"
          aria-hidden="true"
        >
          <span class="h-6 w-6"><component :is="path.icon" /></span>
        </span>
        <span
          class="text-[14px] font-semibold tracking-[0.08em] text-white/55"
          aria-hidden="true"
        >
          {{ path.number }}
        </span>
      </div>
      <div class="mt-6">
        <h3
          class="text-[20px] font-semibold leading-snug text-white sm:text-[22px]"
        >
          {{ path.title }}
        </h3>
        <p
          class="mt-1.5 text-[15px] font-medium leading-snug text-[#4ADE80] sm:text-[16px]"
        >
          {{ path.tagline }}
        </p>
      </div>
      <p class="mt-3 text-[15px] leading-[1.7] text-white/70">
        {{ path.description }}
      </p>
    </div>

    <div class="mt-6 flex flex-col md:mt-0 lg:contents">
      <div
        class="border-t border-white/10 pt-5 md:border-t-0 md:pt-0 lg:mt-6 lg:border-t lg:pt-5"
      >
        <p class="text-[13px] font-semibold text-white/60">
          {{ $t("partnershipPage.paths.suitableFor") }}
        </p>
        <ul class="mt-3 space-y-2.5">
          <li
            v-for="audience in path.suitableFor"
            :key="audience"
            class="flex items-start gap-2.5 text-[14.5px] leading-snug text-white/85"
          >
            <span
              class="mt-[1px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#1AB24F]/20 text-[#4ADE80]"
              aria-hidden="true"
            >
              <span class="h-3 w-3"><Checklist /></span>
            </span>
            {{ audience }}
          </li>
        </ul>
      </div>

      <a
        :href="PARTNER_REGISTER_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="group/cta mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 self-start rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-center text-[15px] font-semibold leading-snug text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0B3146] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80] over-smallest:text-[14px] sm:w-auto sm:px-6 md:mt-8 md:w-full lg:mt-7 lg:self-end lg:whitespace-nowrap lg:px-4 lg:text-[14px] xl:px-6 xl:text-[15px]"
      >
        {{ $t("partnershipPage.paths.cta") }}
        <span class="sr-only">{{
          $t("partnershipPage.accessibility.newTab")
        }}</span>
        <span
          class="h-4 w-4 shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1 motion-reduce:transition-none"
          aria-hidden="true"
        >
          <ArrowRightLine />
        </span>
      </a>
    </div>
  </li>
</template>

<style scoped>
.path-surface {
  transition:
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.path-icon {
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease;
}

@media (hover: hover) {
  .path-card:hover .path-surface {
    border-color: rgba(74, 222, 128, 0.4);
    background-color: rgba(255, 255, 255, 0.07);
  }

  .path-card:hover .path-icon {
    transform: rotate(-6deg) scale(1.06);
    background-color: rgba(26, 178, 79, 0.24);
  }
}

@media (prefers-reduced-motion: reduce) {
  .path-surface,
  .path-icon {
    transition: none;
  }

  .path-card:hover .path-icon {
    transform: none;
  }
}
</style>
