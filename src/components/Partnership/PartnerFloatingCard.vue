<script setup>
import { computed } from "vue";
import {
  toPercentX,
  toPercentY,
} from "@/components/Partnership/ecosystemLayout";

const props = defineProps({
  pathKey: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  anchor: { type: Object, required: true },
  placement: { type: String, default: "above" },
  revealDelay: { type: Number, default: 0 },
  swayDelay: { type: Number, default: 0 },
  isWide: { type: Boolean, default: false },
});

const emit = defineEmits(["activate", "deactivate"]);

const isAbove = computed(() => props.placement === "above");

const anchorStyle = computed(() => ({
  left: toPercentX(props.anchor.x),
  top: toPercentY(props.anchor.y),
}));

const revealStyle = computed(() => ({
  "--reveal-delay": `${props.revealDelay}ms`,
}));

const swayStyle = computed(() => ({
  animationDelay: `${props.swayDelay}s`,
}));
</script>

<template>
  <div
    class="absolute -translate-x-1/2"
    :class="isAbove ? '-translate-y-full' : ''"
    :style="anchorStyle"
  >
    <div
      class="card-reveal"
      :class="isAbove ? 'origin-bottom' : 'origin-top'"
      :style="revealStyle"
    >
      <div
        class="card-sway"
        :class="[
          isAbove ? 'origin-bottom' : 'origin-top',
          isAbove ? 'card-sway-above' : 'card-sway-below',
        ]"
        :style="swayStyle"
      >
        <div
          class="card-body pointer-events-auto relative pb-[7px]"
          :class="[
            isAbove ? 'origin-bottom' : 'origin-top',
            isWide
              ? 'w-[clamp(92px,27cqw,112px)] sm:w-[clamp(212px,34cqw,290px)]'
              : 'w-[clamp(92px,27cqw,112px)] sm:w-[clamp(200px,32cqw,272px)]',
          ]"
          @pointerenter="emit('activate')"
          @pointerleave="emit('deactivate')"
        >
          <span
            class="card-depth absolute inset-x-[3px] bottom-0 top-[10px] rounded-[clamp(12px,2cqw,18px)] bg-gradient-to-r from-[#2FBF65] via-[#6EE29A] to-[#27B35B] dark:from-[#0F6E35] dark:via-[#1FA957] dark:to-[#0D6431]"
            aria-hidden="true"
          />
          <div
            class="relative flex flex-col items-center gap-1.5 rounded-[clamp(12px,2cqw,18px)] border border-white bg-gradient-to-br from-white via-[#F8FCFC] to-[#E6F3F1] px-2 py-2.5 text-center shadow-sm ring-1 ring-[#0E2741]/[0.05] sm:flex-row sm:gap-[clamp(9px,1.5cqw,13px)] sm:px-[clamp(10px,1.7cqw,15px)] sm:py-[clamp(9px,1.6cqw,14px)] sm:text-left dark:border-white/10 dark:from-[#26302F] dark:via-[#202A29] dark:to-[#1B2423] dark:ring-0"
          >
            <span
              class="relative grid h-[clamp(30px,6.8cqw,56px)] w-[clamp(30px,6.8cqw,56px)] shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#EEFBF3] to-[#CDEFDA] text-[#15A04A] shadow-[inset_0_-2px_4px_rgba(22,163,74,0.16)] ring-[1.5px] ring-white dark:from-[#1E3B2B] dark:to-[#163024] dark:text-[#4ADE80] dark:ring-white/10"
              aria-hidden="true"
            >
              <span class="h-[54%] w-[54%]"><component :is="icon" /></span>
            </span>
            <span class="flex min-w-0 flex-col">
              <span
                class="text-[length:clamp(11px,3.3cqw,13px)] font-semibold leading-tight text-[#0E2741] sm:whitespace-nowrap sm:text-[length:clamp(12.5px,2.2cqw,17.5px)] dark:text-[#F1F5F4]"
              >
                {{ $t(`partnershipPage.paths.items.${pathKey}.title`) }}
              </span>
              <span
                class="mt-[0.3em] hidden text-[length:clamp(11px,1.7cqw,13.5px)] leading-snug text-[#465766] sm:block dark:text-[#A9B5B9]"
              >
                {{ $t(`partnershipPage.paths.items.${pathKey}.tagline`) }}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-reveal {
  opacity: 0;
  transform: scale(0.86);
  transition:
    opacity 0.6s ease var(--reveal-delay),
    transform 0.7s cubic-bezier(0.22, 1.2, 0.36, 1) var(--reveal-delay);
}

.partnership-ecosystem.aos-animate .card-reveal {
  opacity: 1;
  transform: none;
}

.card-sway {
  animation: card-sway 8s ease-in-out infinite alternate;
}

.card-sway-below {
  animation-name: card-sway-below;
}

.card-body {
  transform: perspective(900px) rotateX(8deg) scale(1);
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.card-depth {
  box-shadow: 0 6px 12px -6px rgba(26, 178, 79, 0.5);
  transition: box-shadow 0.45s ease;
}

@media (hover: hover) {
  .card-body:hover {
    transform: perspective(900px) rotateX(0deg) scale(1.045);
  }

  .card-body:hover .card-depth {
    box-shadow: 0 8px 18px -6px rgba(26, 178, 79, 0.7);
  }
}

@keyframes card-sway {
  from {
    transform: perspective(900px) rotateX(0deg) rotateY(-3deg);
  }
  to {
    transform: perspective(900px) rotateX(5deg) rotateY(3deg);
  }
}

@keyframes card-sway-below {
  from {
    transform: perspective(900px) rotateX(0deg) rotateY(3deg);
  }
  to {
    transform: perspective(900px) rotateX(-5deg) rotateY(-3deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .card-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .card-sway {
    animation: none;
  }

  .card-body,
  .card-depth {
    transition: none;
  }
}
</style>
