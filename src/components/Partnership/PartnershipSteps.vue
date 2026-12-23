<script setup>
import SectionHeading from "@/components/Partnership/SectionHeading.vue";
import { joinSteps } from "@/Data/PartnershipList";

const NAMESPACE = "partnershipPage.steps";
const STEP_INTERVAL_MS = 450;

const steps = joinSteps.map((key, index) => ({
  key,
  number: String(index + 1).padStart(2, "0"),
  isLast: index === joinSteps.length - 1,
  style: { "--step-delay": `${index * STEP_INTERVAL_MS}ms` },
}));
</script>

<template>
  <section
    class="relative isolate px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8"
    aria-labelledby="partnership-steps-title"
  >
    <div
      class="pointer-events-none absolute inset-x-0 top-[38%] -z-10 h-[300px] bg-[radial-gradient(rgba(25,82,121,0.12)_1px,transparent_1.5px)] bg-[length:22px_22px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_10%,transparent_75%)] dark:bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1.5px)]"
      aria-hidden="true"
    />

    <SectionHeading
      heading-id="partnership-steps-title"
      :eyebrow="$t(`${NAMESPACE}.eyebrow`)"
      :title="$t(`${NAMESPACE}.title`)"
    />

    <ol
      data-aos="partnership-steps"
      class="steps-timeline mx-auto mt-12 grid max-w-[1080px] md:mt-16 md:grid-cols-3 md:gap-x-8"
    >
      <li
        v-for="step in steps"
        :key="step.key"
        class="relative grid grid-cols-[48px_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 md:row-span-3 md:grid-cols-1 md:grid-rows-subgrid md:justify-items-center md:gap-y-0 md:pb-0 md:text-center"
        :style="step.style"
      >
        <span
          v-if="!step.isLast"
          class="step-connector absolute bottom-2 left-[23px] top-[56px] w-[2px] overflow-hidden rounded-full bg-[#D5E8DD] md:bottom-auto md:left-[calc(50%+40px)] md:right-[calc(-50%+8px)] md:top-[27px] md:h-[2px] md:w-auto dark:bg-white/10"
          aria-hidden="true"
        >
          <span
            class="step-connector-fill absolute inset-0 bg-gradient-to-b from-[#1AB24F] to-[#0A8C42] md:bg-gradient-to-r dark:from-[#3DDC84] dark:to-[#1AB24F]"
          />
        </span>

        <span
          class="step-node relative row-span-2 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#10844A] to-[#0A6B45] text-[15px] font-semibold text-white shadow-sm ring-[6px] ring-[#1AB24F]/10 md:row-span-1 md:h-14 md:w-14 md:text-[16px] dark:ring-[#3DDC84]/10"
          aria-hidden="true"
        >
          {{ step.number }}
        </span>

        <h3
          class="step-copy pt-2.5 text-[18px] font-semibold leading-snug text-[#0B3146] sm:text-[19px] md:mt-6 md:pt-0 dark:text-[#F1F5F4]"
        >
          {{ $t(`${NAMESPACE}.items.${step.key}.title`) }}
        </h3>
        <p
          class="step-copy mt-2 max-w-[320px] text-[15px] leading-[1.7] text-[#56636F] dark:text-[#B5B5B5]"
        >
          {{ $t(`${NAMESPACE}.items.${step.key}.description`) }}
        </p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.step-node {
  opacity: 0;
  transform: scale(0.7);
  transition:
    opacity 0.45s ease var(--step-delay),
    transform 0.6s cubic-bezier(0.22, 1.3, 0.36, 1) var(--step-delay);
}

.step-copy {
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 0.6s ease calc(var(--step-delay) + 120ms),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)
      calc(var(--step-delay) + 120ms);
}

.step-connector-fill {
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)
    calc(var(--step-delay) + 250ms);
}

@media (min-width: 768px) {
  .step-connector-fill {
    transform: scaleX(0);
    transform-origin: left;
  }
}

.steps-timeline.aos-animate .step-node,
.steps-timeline.aos-animate .step-copy,
.steps-timeline.aos-animate .step-connector-fill {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .step-node,
  .step-copy,
  .step-connector-fill {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
