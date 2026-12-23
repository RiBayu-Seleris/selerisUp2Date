<script setup>
import { computed } from "vue";

const props = defineProps({
  headingId: { type: String, required: true },
  title: { type: String, required: true },
  eyebrow: { type: String, default: "" },
  align: { type: String, default: "center" },
  isInverse: { type: Boolean, default: false },
});

const alignClass = computed(() =>
  props.align === "center"
    ? "items-center text-center"
    : "items-start text-left",
);

const eyebrowClass = computed(() =>
  props.isInverse ? "text-[#4ADE80]" : "text-[#0E7F40] dark:text-[#3DDC84]",
);

const titleClass = computed(() =>
  props.isInverse
    ? "text-white"
    : "text-[#0B3146] dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] dark:bg-clip-text dark:text-transparent",
);
</script>

<template>
  <div class="flex flex-col" :class="alignClass">
    <p
      v-if="eyebrow"
      data-aos="fade-up"
      class="text-[14px] font-semibold sm:text-[15px] lg:text-[16px]"
      :class="eyebrowClass"
    >
      {{ eyebrow }}
    </p>
    <h2
      :id="headingId"
      data-aos="fade-up"
      data-aos-delay="100"
      class="max-w-[680px] text-balance text-[length:clamp(26px,7vw,30px)] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[32px] lg:text-[36px]"
      :class="[titleClass, eyebrow ? 'mt-2.5' : '']"
    >
      {{ title }}
    </h2>
  </div>
</template>
