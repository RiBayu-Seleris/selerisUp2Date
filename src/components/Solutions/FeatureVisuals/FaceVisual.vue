<script setup>
const FACE_MESH_PATH =
  "M107 22L60 46M107 22L154 46M60 46L36 96M154 46L178 96M107 22L107 72M60 46L107 72M154 46L107 72M60 46L70 100M154 46L144 100M36 96L70 100M178 96L144 100M107 72L70 100M107 72L144 100M70 100L107 132M144 100L107 132M70 100L52 164M144 100L162 164M36 96L52 164M178 96L162 164M107 132L84 166M107 132L130 166M84 166L107 176M130 166L107 176M52 164L84 166M162 164L130 166M52 164L72 208M162 164L142 208M84 166L72 208M130 166L142 208M72 208L107 232M142 208L107 232M107 176L107 232M107 176L72 208M107 176L142 208M70 100L84 166M144 100L130 166";
const FACE_LANDMARKS = [
  [107, 22],
  [60, 46],
  [154, 46],
  [36, 96],
  [178, 96],
  [70, 100],
  [144, 100],
  [107, 132],
  [84, 166],
  [130, 166],
  [107, 176],
  [52, 164],
  [162, 164],
  [107, 232],
  [72, 208],
  [142, 208],
  [107, 72],
];

defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <svg class="face-mesh" viewBox="0 0 214 252">
      <path :d="FACE_MESH_PATH" />
      <circle
        v-for="[x, y] in FACE_LANDMARKS"
        :key="`${x}-${y}`"
        :cx="x"
        :cy="y"
        r="3"
      />
    </svg>
    <div class="face-beam" />
    <p class="face-tag">
      <b>{{ $t(`${textKey}.value`) }}</b>
      <span>{{ $t(`${textKey}.label`) }}</span>
    </p>
  </div>
</template>

<style scoped>
.face-mesh {
  position: absolute;
  top: 16px;
  left: 50%;
  width: 214px;
  height: 252px;
  margin-left: -107px;
  fill: none;
  stroke: var(--faint);
  stroke-width: 1.4;
}

.face-mesh circle {
  fill: var(--green);
  stroke: none;
}

.face-beam {
  position: absolute;
  top: 20px;
  left: 50%;
  width: 236px;
  height: 60px;
  margin-left: -118px;
  border-bottom: 2px solid var(--green);
  background: linear-gradient(transparent, rgba(26, 178, 79, 0.2));
  animation: face-beam 5s ease-in-out infinite;
}

@keyframes face-beam {
  0%,
  100% {
    transform: translateY(-20px);
  }

  50% {
    transform: translateY(176px);
  }
}

.face-tag {
  position: absolute;
  right: 7%;
  bottom: 26px;
  padding: 12px 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--window);
}

.face-tag b {
  display: block;
  font-size: 24px;
  line-height: 1.2;
}

.face-tag span {
  color: var(--muted);
  font-size: 12px;
}

@media (max-width: 639px) {
  .face-mesh,
  .face-beam {
    left: 40%;
  }

  .face-tag {
    right: 4%;
    bottom: 16px;
    padding: 10px 12px;
  }
}
</style>
