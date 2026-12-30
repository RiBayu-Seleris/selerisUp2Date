<script setup>
defineProps({
  title: { type: String, required: true },
  note: { type: String, required: true },
});
</script>

<template>
  <div class="feature-panel">
    <p class="feature-panel-head">
      <b>{{ title }}</b>
      <span>{{ note }}</span>
    </p>
    <slot />
  </div>
</template>

<style scoped>
.feature-panel {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(88%, 440px);
  padding: 18px 20px;
  transform: translate(-50%, -50%);
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--window);
}

.feature-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.feature-panel-head span {
  flex: none;
  color: var(--muted);
  white-space: nowrap;
}

@media (max-width: 639px) {
  .feature-panel {
    width: 92%;
    padding: 14px;
  }
}
</style>
