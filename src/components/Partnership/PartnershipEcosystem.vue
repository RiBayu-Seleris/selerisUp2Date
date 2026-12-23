<script setup>
import { onMounted, ref } from "vue";
import EcosystemConnections from "@/components/Partnership/EcosystemConnections.vue";
import EcosystemOrbits from "@/components/Partnership/EcosystemOrbits.vue";
import EcosystemPlatform from "@/components/Partnership/EcosystemPlatform.vue";
import GlassAnalyticsPanel from "@/components/Partnership/GlassAnalyticsPanel.vue";
import PartnerFloatingCard from "@/components/Partnership/PartnerFloatingCard.vue";
import {
  AMBIENT_PARTICLES,
  ANALYTICS_PANELS,
  PARTNER_CARD_LAYOUT,
  PLATFORM,
  REVEAL_DELAY_MS,
  toPercentBox,
  toPercentX,
  toPercentY,
} from "@/components/Partnership/ecosystemLayout";
import { partnerPaths } from "@/Data/PartnershipList";

const WIDE_CARD_KEY = "solution";

const activePathKey = ref(null);
const isMotionAllowed = ref(false);

const cards = partnerPaths.map((path) => ({
  ...path,
  ...PARTNER_CARD_LAYOUT[path.key],
  isWide: path.key === WIDE_CARD_KEY,
}));

const panels = ANALYTICS_PANELS.map((panel) => ({
  ...panel,
  boxStyle: toPercentBox(panel.box),
  revealStyle: { "--reveal-delay": `${panel.revealDelay}ms` },
  floatStyle: {
    animationDuration: `${panel.floatDuration}s`,
    animationDelay: `${panel.floatDelay}s`,
  },
}));

const particles = AMBIENT_PARTICLES.map((particle) => ({
  ...particle,
  style: {
    left: `calc(${toPercentX(particle.x)} - ${particle.size / 2}px)`,
    top: `calc(${toPercentY(particle.y)} - ${particle.size / 2}px)`,
    width: `${particle.size}px`,
    height: `${particle.size}px`,
    animationDuration: `${particle.duration}s`,
    animationDelay: `${particle.delay}s`,
  },
}));

const orbitRevealStyle = { "--reveal-delay": `${REVEAL_DELAY_MS.orbits}ms` };
const particleRevealStyle = { "--reveal-delay": `${REVEAL_DELAY_MS.flow}ms` };
const platformRevealStyle = {
  "--reveal-delay": `${REVEAL_DELAY_MS.platform}ms`,
  transformOrigin: `${toPercentX(PLATFORM.x)} ${toPercentY(PLATFORM.y)}`,
};

const activatePath = (key) => {
  activePathKey.value = key;
};

const deactivatePath = (key) => {
  if (activePathKey.value === key) activePathKey.value = null;
};

onMounted(() => {
  isMotionAllowed.value = !window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches;
});
</script>

<template>
  <div
    class="partnership-ecosystem relative -mx-4 w-[calc(100%+2rem)] [container-type:inline-size] sm:mx-auto sm:w-full sm:max-w-[640px] lg:max-w-[760px]"
    data-aos="partnership-ecosystem"
    aria-hidden="true"
  >
    <div class="relative aspect-[840/660] w-full">
      <div class="ecosystem-fade absolute inset-0" :style="orbitRevealStyle">
        <EcosystemOrbits />
      </div>

      <div
        v-for="panel in panels"
        :key="panel.variant"
        class="pointer-events-none absolute hidden sm:block"
        :style="panel.boxStyle"
      >
        <div class="ecosystem-rise h-full w-full" :style="panel.revealStyle">
          <div class="panel-float h-full w-full" :style="panel.floatStyle">
            <div class="h-full w-full" :style="{ transform: panel.transform }">
              <GlassAnalyticsPanel :variant="panel.variant" />
            </div>
          </div>
        </div>
      </div>

      <div class="ecosystem-pop absolute inset-0" :style="platformRevealStyle">
        <EcosystemPlatform :is-highlighted="activePathKey !== null" />
      </div>

      <EcosystemConnections
        :active-key="activePathKey"
        :is-motion-allowed="isMotionAllowed"
      />

      <PartnerFloatingCard
        v-for="card in cards"
        :key="card.key"
        :path-key="card.key"
        :icon="card.icon"
        :anchor="card.anchor"
        :placement="card.placement"
        :reveal-delay="card.revealDelay"
        :sway-delay="card.swayDelay"
        :is-wide="card.isWide"
        @activate="activatePath(card.key)"
        @deactivate="deactivatePath(card.key)"
      />

      <div
        class="ecosystem-fade pointer-events-none absolute inset-0"
        :style="particleRevealStyle"
      >
        <span
          v-for="(particle, index) in particles"
          :key="index"
          class="ambient-particle absolute rounded-full bg-[radial-gradient(circle,#F0FFF5_0%,#4ADE80_45%,transparent_72%)]"
          :class="particle.isCompactVisible ? '' : 'hidden sm:block'"
          :style="particle.style"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ecosystem-fade {
  opacity: 0;
  transition: opacity 0.9s ease var(--reveal-delay);
}

.ecosystem-rise {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.9s ease var(--reveal-delay),
    transform 1s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay);
}

.ecosystem-pop {
  opacity: 0;
  transform: scale(0.9);
  transition:
    opacity 0.8s ease var(--reveal-delay),
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay);
}

.partnership-ecosystem.aos-animate .ecosystem-fade,
.partnership-ecosystem.aos-animate .ecosystem-rise,
.partnership-ecosystem.aos-animate .ecosystem-pop {
  opacity: 1;
  transform: none;
}

.panel-float {
  animation: panel-float 9s ease-in-out infinite alternate;
}

.ambient-particle {
  animation: particle-drift 10s ease-in-out infinite alternate;
}

@keyframes panel-float {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-9px);
  }
}

@keyframes particle-drift {
  from {
    transform: translateY(0);
    opacity: 0.45;
  }
  to {
    transform: translateY(-12px);
    opacity: 0.95;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecosystem-fade,
  .ecosystem-rise,
  .ecosystem-pop {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .panel-float,
  .ambient-particle {
    animation: none;
  }
}
</style>
