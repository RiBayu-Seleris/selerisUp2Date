<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { Translation as I18nT } from "vue-i18n";
import { kemenkesLogos, supportedLists } from "@/Data/SupportedLists.js";
import { useLocalizedList } from "@/utils/i18nList";

const localizedSupported = useLocalizedList("supported", supportedLists, [
  "title",
  "numberLabel",
  "name",
]);

const viewportWidth = ref(null);
let viewportObserver;

function playStatementShine({ currentTarget, pointerType }) {
  if (
    pointerType === "touch" ||
    !window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    ).matches
  ) {
    return;
  }

  const band = currentTarget.querySelector(".statement-shine-band");
  if (band.getAnimations().length) return;

  band.animate({ transform: ["translateX(-100%)", "translateX(100%)"] }, 1000);
}

onMounted(() => {
  viewportObserver = new ResizeObserver(([viewport]) => {
    viewportWidth.value = `${viewport.contentRect.width}px`;
  });
  viewportObserver.observe(document.documentElement);
});

onUnmounted(() => viewportObserver?.disconnect());
</script>

<template>
  <div
    class="statement-layout relative z-10 mx-auto max-w-[1440px] font-poppins lg:px-6 xl:px-8"
    :style="{ '--statement-viewport-width': viewportWidth }"
  >
    <header
      class="mb-6 flex flex-col items-center text-center sm:mb-8 lg:mb-12"
    >
      <h2
        class="text-[24px] font-medium text-[#195279] sm:text-[30px] md:text-[32px] lg:text-[44px] xl:text-[48px] dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] dark:bg-clip-text dark:text-transparent"
      >
        {{ $t("home.supported.title") }}
      </h2>
      <p
        class="text-[14px] font-normal tracking-wide text-[#1DC457] sm:mt-2 sm:text-[16px] md:text-[18px] lg:mt-4 lg:text-2xl xl:text-[22px] dark:text-[#6A6A6A]"
      >
        {{ $t("home.supported.subtitle") }}
      </p>
    </header>

    <div
      class="relative isolate grid auto-rows-fr grid-cols-1 gap-6 md:gap-8 lg:auto-rows-auto lg:grid-cols-2 lg:gap-x-10 lg:gap-y-0 xl:gap-x-12"
    >
      <article
        v-for="card in localizedSupported"
        :key="card.id"
        :aria-labelledby="`${card.id}-title`"
        class="animated-border-wrapper relative grid min-w-0 rounded-[22px] p-[1px] lg:row-span-5 lg:grid-rows-subgrid xl:rounded-[28px] dark:rounded-xl"
        @pointerenter="playStatementShine"
      >
        <div
          :class="{
            'justify-center md:justify-start': card.id === 'idak-statement',
          }"
          class="statement-card relative isolate flex min-w-0 flex-col items-center rounded-[21px] bg-white px-3 py-5 text-center text-[#124365] sm:px-6 sm:py-6 lg:row-span-5 lg:grid lg:grid-cols-1 lg:grid-rows-subgrid lg:items-start lg:justify-items-center xl:rounded-[27px] dark:rounded-xl dark:bg-[#17181A] dark:text-[#FAFAFA]"
        >
          <span class="statement-shine" aria-hidden="true">
            <span class="statement-shine-band"></span>
          </span>

          <h3
            :id="`${card.id}-title`"
            class="statement-divider flex w-full items-center gap-2 text-xl font-semibold leading-tight tracking-tight sm:gap-4 sm:text-[22px] lg:self-center lg:text-[26px] dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] dark:bg-clip-text dark:text-transparent"
          >
            <span>{{ card.title }}</span>
          </h3>

          <div class="mt-3 w-full sm:mt-4">
            <img
              :src="kemenkesLogos.light"
              :alt="$t('supported.0.name')"
              width="1280"
              height="579"
              class="h-[76px] w-full object-contain sm:h-[96px] dark:hidden"
            />
            <img
              :src="kemenkesLogos.dark"
              :alt="$t('supported.0.name')"
              width="1362"
              height="617"
              class="hidden h-[76px] w-full object-contain sm:h-[96px] dark:block"
            />
          </div>

          <p
            class="mt-3 flex w-full max-w-xs items-stretch rounded-full border border-[#5CC4B6] text-[13px] leading-tight lg:text-sm dark:border-[#FAFAFA]/30"
          >
            <span
              class="flex items-center justify-center rounded-s-full bg-[#D3F2EC] px-1.5 py-1.5 font-medium text-[#085A53] sm:px-3 dark:bg-[#323232] dark:text-[#FAFAFA]"
            >
              {{ card.numberLabel }}
            </span>
            <span
              class="shrink-0 grow self-center whitespace-nowrap px-1.5 py-1.5 font-semibold tabular-nums sm:px-3"
            >
              {{ card.certificate_number }}
            </span>
          </p>

          <p
            class="statement-divider mt-4 flex w-full items-center gap-2 text-sm font-medium leading-snug sm:mt-5 sm:gap-4 lg:self-center lg:text-base"
          >
            <span>{{ card.name }}</span>
          </p>

          <I18nT
            v-if="card.id === 'official-statement'"
            keypath="supported.0.description"
            tag="p"
            scope="global"
            class="mt-3 max-w-[52ch] text-sm font-normal leading-[1.55] text-[#344F62] sm:mt-4 lg:text-[15px] dark:text-[#AEA9B1]"
          >
            <template #product>
              <strong class="font-semibold text-[#124365] dark:text-[#FAFAFA]">
                {{ $t("supported.0.product") }}
              </strong>
            </template>
            <template #classification>
              <strong class="font-semibold text-[#124365] dark:text-[#FAFAFA]">
                {{ $t("supported.0.classification") }}
              </strong>
            </template>
          </I18nT>

          <div v-else class="flex w-full flex-col items-center">
            <p
              class="mt-3 text-sm font-medium leading-snug text-[#636363] sm:mt-4 lg:text-base dark:text-[#D4D4D4]"
            >
              {{ $t("supported.1.company") }}
            </p>
            <p
              class="mt-3 w-fit max-w-full rounded-full border border-[#5CC4B6] bg-[#EEF9F6] px-4 py-2 text-sm font-semibold leading-snug text-[#00696A] lg:text-base dark:border-[#FAFAFA]/30 dark:bg-[#323232] dark:text-[#FAFAFA]"
            >
              {{ $t("supported.1.category") }}
            </p>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.statement-layout {
  width: calc(var(--statement-viewport-width, 100%) - 2 * theme(spacing.8));
}

@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes spin-border {
  to {
    --angle: 360deg;
  }
}

.animated-border-wrapper::before {
  position: absolute;
  inset: 0;
  z-index: 1;
  padding: 1px;
  border-radius: inherit;
  background: #ced9d6;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  content: "";
}

.dark .animated-border-wrapper::before {
  background: conic-gradient(
    from var(--angle),
    #1a1a1a 0%,
    #4a4a4a 25%,
    #e8e8e8 45%,
    #ffffff 50%,
    #e8e8e8 55%,
    #4a4a4a 75%,
    #1a1a1a 100%
  );
  animation: spin-border 8s linear infinite;
}

.statement-shine {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: none;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
}

.statement-shine-band {
  --shine-half-width: 3rem;
  --shine-color: 255 255 255;
  --shine-opacity: 70%;
  position: absolute;
  inset: 0;
  background: linear-gradient(
    108deg,
    transparent calc(50% - var(--shine-half-width)),
    rgb(var(--shine-color) / var(--shine-opacity)) 50%,
    transparent calc(50% + var(--shine-half-width))
  );
  transform: translateX(-100%);
}

.dark .statement-shine-band {
  --shine-half-width: 0.7rem;
  --shine-color: 255 255 255;
  --shine-opacity: 10%;
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .animated-border-wrapper {
    transition: transform 400ms ease;
  }

  .animated-border-wrapper:hover {
    transform: scale(1.025);
  }

  .statement-shine {
    display: block;
  }
}

.statement-divider::before,
.statement-divider::after {
  flex: 1;
  min-width: 6px;
  height: 1px;
  background: linear-gradient(
    to left,
    var(--statement-line, #83a9ad),
    transparent
  );
  content: "";
}

.statement-divider::after {
  transform: scaleX(-1);
}

.dark .statement-divider {
  --statement-line: #565656;
}

.statement-card::before,
.statement-card::after {
  --kemenkes-mark-h: clamp(3.5rem, 9vw, 8rem);
  --kemenkes-mark-x: clamp(-2.75rem, -3vw, -1rem);
  position: absolute;
  bottom: 0;
  z-index: -1;
  width: calc(
    var(--kemenkes-mark-h) * 1.34 * 560 / 579 + var(--kemenkes-mark-x)
  );
  height: var(--kemenkes-mark-h);
  border-bottom-left-radius: inherit;
  background: url("/assets/images/certificate-icon/Kemenkes.webp") no-repeat
    var(--kemenkes-mark-x) top / auto 134%;
  opacity: 0.18;
  pointer-events: none;
  content: "";
}

.statement-card::before {
  left: 0;
}

.statement-card::after {
  right: 0;
  transform: scaleX(-1);
}

.dark .statement-card::before,
.dark .statement-card::after {
  background: #ffffff;
  opacity: 0.07;
  -webkit-mask: url("/assets/images/certificate-icon/Kemenkes.webp") no-repeat
    var(--kemenkes-mark-x) top / auto 134%;
  mask: url("/assets/images/certificate-icon/Kemenkes.webp") no-repeat
    var(--kemenkes-mark-x) top / auto 134%;
}
</style>
