<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, default: "" },
  buttonLabel: { type: String, required: true },
  href: { type: String, default: "/book-a-demo" },
  accent: { type: String, default: "#0E4BC7" },
});
</script>

<template>
  <div
    class="demo-card relative isolate overflow-hidden rounded-[24px] lg:rounded-[32px] px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16 text-white"
    :style="{ '--demo-accent': accent }"
  >
    <span aria-hidden="true" class="demo-ring demo-ring-a" />
    <span aria-hidden="true" class="demo-ring demo-ring-b" />
    <span aria-hidden="true" class="demo-glow" />

    <div
      class="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-14"
    >
      <div class="max-w-[640px]">
        <h2
          class="text-[24px] sm:text-[30px] lg:text-[32px] xl:text-[36px] font-medium leading-[1.2] tracking-[-0.01em]"
        >
          {{ title }}
        </h2>
        <p
          v-if="text"
          class="mt-3 sm:mt-4 text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-relaxed text-white/90"
        >
          {{ text }}
        </p>
      </div>

      <a
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        class="demo-btn shrink-0 inline-flex w-full sm:w-auto sm:self-start lg:self-auto items-center justify-center gap-3 h-12 lg:h-14 px-7 lg:px-8 rounded-full bg-white text-[15px] lg:text-[17px] font-medium"
      >
        {{ buttonLabel }}
        <svg
          viewBox="0 0 20 20"
          fill="none"
          class="demo-btn__arrow w-[18px] h-[18px]"
          aria-hidden="true"
        >
          <path
            d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </a>
    </div>
  </div>
</template>

<style scoped>
.demo-card {
  background: linear-gradient(165deg, #0b3a9e 0%, #0e4bc7 55%, #2f8fd6 100%);
  box-shadow: 0 30px 60px -36px rgba(14, 75, 199, 0.55);
}

@media (min-width: 1024px) {
  .demo-card {
    background: linear-gradient(
      115deg,
      #0b3a9e 0%,
      #0e4bc7 42%,
      #2f8fd6 78%,
      #4fb7dc 100%
    );
  }
}

.demo-ring {
  position: absolute;
  z-index: 0;
  border-radius: 999px;
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  pointer-events: none;
}

.demo-ring-a {
  width: 420px;
  height: 420px;
  right: -110px;
  top: -170px;
}

.demo-ring-b {
  width: 640px;
  height: 640px;
  right: -260px;
  top: -250px;
  border-color: rgba(255, 255, 255, 0.1);
}

.demo-glow {
  position: absolute;
  z-index: 0;
  right: 8%;
  bottom: -60%;
  width: 60%;
  height: 120%;
  border-radius: 999px;
  background: radial-gradient(
    closest-side,
    rgba(255, 255, 255, 0.22),
    rgba(255, 255, 255, 0)
  );
  pointer-events: none;
}

.demo-btn {
  color: var(--demo-accent);
  box-shadow: 0 14px 30px -16px rgba(4, 22, 70, 0.55);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.demo-btn__arrow {
  transition: transform 0.3s ease;
}

.demo-btn:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 3px;
}

@media (hover: hover) {
  .demo-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 36px -16px rgba(4, 22, 70, 0.65);
  }

  .demo-btn:hover .demo-btn__arrow {
    transform: translateX(3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .demo-btn,
  .demo-btn__arrow {
    transition: none;
  }

  .demo-btn:hover,
  .demo-btn:hover .demo-btn__arrow {
    transform: none;
  }
}
</style>
