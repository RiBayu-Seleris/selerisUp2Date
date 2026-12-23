<script setup>
defineProps({
  id: { type: String, required: true },
  type: { type: String, default: "linearGradient" },
  geometry: { type: Object, default: () => ({}) },
  stops: { type: Array, required: true },
});
</script>

<template>
  <component :is="type" :id="id" v-bind="geometry">
    <stop
      v-for="stop in stops"
      :key="stop.offset"
      class="theme-stop"
      :offset="stop.offset"
      :style="stop.style"
    />
  </component>
</template>

<style scoped>
.theme-stop {
  stop-color: var(--stop-light);
  stop-opacity: var(--stop-light-opacity);
}

.dark .theme-stop {
  stop-color: var(--stop-dark);
  stop-opacity: var(--stop-dark-opacity);
}
</style>
