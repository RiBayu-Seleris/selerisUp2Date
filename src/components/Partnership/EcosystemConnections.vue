<script setup>
import {
  CONNECTIONS,
  REVEAL_DELAY_MS,
  VIEW_BOX,
} from "@/components/Partnership/ecosystemLayout";

defineProps({
  activeKey: { type: String, default: null },
  isMotionAllowed: { type: Boolean, default: false },
});

const PULSE_DURATION_SECONDS = 3.6;
const PULSE_STAGGER_SECONDS = 1.2;

const connections = CONNECTIONS.map((connection, index) => ({
  ...connection,
  revealStyle: { "--reveal-delay": `${connection.revealDelay}ms` },
  pulseBegin: `${index * PULSE_STAGGER_SECONDS}s`,
}));

const pulseDuration = `${PULSE_DURATION_SECONDS}s`;
const flowStyle = { "--reveal-delay": `${REVEAL_DELAY_MS.flow}ms` };
</script>

<template>
  <svg
    class="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
    :viewBox="VIEW_BOX"
    fill="none"
  >
    <defs>
      <filter
        id="partnership-connection-glow"
        x="-30%"
        y="-30%"
        width="160%"
        height="160%"
        color-interpolation-filters="sRGB"
      >
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
    </defs>

    <g
      v-for="connection in connections"
      :key="connection.key"
      class="connection"
      :class="{ 'is-active': activeKey === connection.key }"
      :style="connection.revealStyle"
    >
      <path
        :d="connection.path"
        pathLength="100"
        class="connection-glow stroke-[#4ADE80] dark:stroke-[#3DDC84]"
        stroke-width="5"
        filter="url(#partnership-connection-glow)"
      />
      <path
        :d="connection.path"
        pathLength="100"
        class="connection-line stroke-[#22C55E] dark:stroke-[#4ADE80]"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <circle
        :cx="connection.start.x"
        :cy="connection.start.y"
        r="3.6"
        class="connection-node fill-[#F2FFF6] stroke-[#22C55E]"
        stroke-width="1.6"
      />
      <circle
        :cx="connection.end.x"
        :cy="connection.end.y"
        r="8"
        class="connection-node connection-node-end fill-[#4ADE80]/30"
      />
      <circle
        :cx="connection.end.x"
        :cy="connection.end.y"
        r="4.2"
        class="connection-node connection-node-end fill-[#F2FFF6] stroke-[#22C55E]"
        stroke-width="1.8"
      />
    </g>

    <g v-if="isMotionAllowed" class="connection-flow" :style="flowStyle">
      <g
        v-for="connection in connections"
        :key="`flow-${connection.key}`"
        opacity="0"
      >
        <circle r="7" class="fill-[#4ADE80]/35" />
        <circle r="2.8" class="fill-[#F4FFF8]" />
        <animateMotion
          :path="connection.path"
          :dur="pulseDuration"
          :begin="connection.pulseBegin"
          repeatCount="indefinite"
          keyPoints="0;1;1"
          keyTimes="0;0.7;1"
          calcMode="linear"
        />
        <animate
          attributeName="opacity"
          values="0;1;1;0;0"
          keyTimes="0;0.08;0.62;0.7;1"
          :dur="pulseDuration"
          :begin="connection.pulseBegin"
          repeatCount="indefinite"
        />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.connection-line,
.connection-glow {
  stroke-dasharray: 100 120;
  stroke-dashoffset: 100;
  transition:
    stroke-dashoffset 0.75s cubic-bezier(0.4, 0, 0.2, 1) var(--reveal-delay),
    stroke-width 0.35s ease,
    opacity 0.35s ease;
}

.connection-glow {
  opacity: 0.45;
}

.connection-node {
  opacity: 0;
  transition: opacity 0.4s ease var(--reveal-delay);
}

.connection-node-end {
  transition-delay: calc(var(--reveal-delay) + 600ms);
}

.connection-flow {
  opacity: 0;
  transition: opacity 0.6s ease var(--reveal-delay);
}

.partnership-ecosystem.aos-animate .connection-line,
.partnership-ecosystem.aos-animate .connection-glow {
  stroke-dashoffset: 0;
}

.partnership-ecosystem.aos-animate .connection-node,
.partnership-ecosystem.aos-animate .connection-flow {
  opacity: 1;
}

.connection.is-active .connection-line {
  stroke-width: 2.8;
}

.connection.is-active .connection-glow {
  opacity: 0.9;
  stroke-width: 8;
}

@media (prefers-reduced-motion: reduce) {
  .connection-line,
  .connection-glow {
    stroke-dashoffset: 0;
    transition: none;
  }

  .connection-node {
    opacity: 1;
    transition: none;
  }
}
</style>
