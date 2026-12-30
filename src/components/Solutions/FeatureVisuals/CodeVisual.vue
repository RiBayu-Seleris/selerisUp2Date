<script setup>
defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});
</script>

<template>
  <div class="solution-feature-visual code-visual" aria-hidden="true">
    <div class="code-panel">
      <p
        v-for="(line, lineIndex) in feature.lines"
        :key="lineIndex"
        :style="{ '--line-index': lineIndex }"
      >
        <template v-for="(token, tokenIndex) in line" :key="tokenIndex">
          <i v-if="token.kind === 'comment'">{{ $t(`${textKey}.comment`) }}</i>
          <em v-else-if="token.kind === 'value'">{{ token.text }}</em>
          <template v-else>{{ token.text }}</template>
        </template>
      </p>
    </div>
  </div>
</template>

<style scoped>
.solution-feature-visual.code-visual {
  border-color: transparent;
  background: #14283a;
}

.code-panel {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(90%, 480px);
  padding: 18px 20px;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  background: #0f1f2e;
  color: #d7e3ee;
  font:
    13px/1.85 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  white-space: pre;
  overflow: hidden;
}

.code-panel p {
  animation: code-line 9s linear infinite;
  animation-delay: calc(var(--line-index) * 0.45s);
}

.code-panel em {
  color: #7be3a4;
  font-style: normal;
}

.code-panel i {
  color: #7f95a8;
  font-style: normal;
}

@keyframes code-line {
  0% {
    opacity: 0;
  }

  4%,
  90% {
    opacity: 1;
  }

  96%,
  100% {
    opacity: 0;
  }
}

@media (max-width: 639px) {
  .code-panel {
    width: 94%;
    padding: 14px;
    font-size: 11px;
  }
}
</style>
