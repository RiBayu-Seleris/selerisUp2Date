<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const BRAND_SWATCHES = ["#1ab24f", "#195279", "#d9822b"];

const props = defineProps({
  textKey: { type: String, required: true },
  feature: { type: Object, required: true },
});

const { tm, rt } = useI18n();

const brands = computed(() =>
  tm(`${props.textKey}.brands`).map((label, index) => ({
    label: rt(label),
    swatch: BRAND_SWATCHES[index],
  })),
);
</script>

<template>
  <div class="solution-feature-visual" aria-hidden="true">
    <ul class="brand-list">
      <li v-for="brand in brands" :key="brand.swatch">
        <i :style="{ background: brand.swatch }" />{{ brand.label }}
      </li>
    </ul>
    <div class="brand-phone">
      <p class="brand-logo">
        <i /><b>{{ $t(`${textKey}.ownBrand`) }}</b>
      </p>
      <div class="brand-line" />
      <div class="brand-line is-short" />
      <div class="brand-ring" />
      <div class="brand-button" />
    </div>
  </div>
</template>

<style scoped>
.brand-list {
  position: absolute;
  top: 50%;
  left: 6%;
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  transform: translateY(-50%);
  list-style: none;
}

.brand-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--window);
  font-size: 12px;
}

.brand-list li i {
  width: 14px;
  height: 14px;
  border-radius: 4px;
}

.brand-phone {
  position: absolute;
  top: 24px;
  bottom: -1px;
  left: 50%;
  width: 196px;
  margin-left: -98px;
  padding: 16px;
  border: 1px solid var(--line);
  border-bottom: 0;
  border-radius: 22px 22px 0 0;
  background: var(--window);
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.brand-logo i {
  width: 28px;
  height: 28px;
  border-radius: 8px;
}

.brand-line {
  height: 9px;
  margin-bottom: 10px;
  border-radius: 5px;
  background: var(--soft);
}

.brand-line.is-short {
  width: 70%;
}

.brand-ring {
  width: 84px;
  height: 84px;
  margin: 16px auto;
  border: 9px solid;
  border-radius: 50%;
  animation: brand-ring 9s ease-in-out infinite;
}

.brand-button {
  height: 32px;
  border-radius: 16px;
}

.brand-logo i,
.brand-button {
  animation: brand-fill 9s ease-in-out infinite;
}

@keyframes brand-fill {
  0%,
  27%,
  100% {
    background: #1ab24f;
  }

  33%,
  60% {
    background: #195279;
  }

  66%,
  94% {
    background: #d9822b;
  }
}

@keyframes brand-ring {
  0%,
  27%,
  100% {
    border-color: #1ab24f;
  }

  33%,
  60% {
    border-color: #195279;
  }

  66%,
  94% {
    border-color: #d9822b;
  }
}

@media (max-width: 639px) {
  .brand-list {
    left: 3%;
  }

  .brand-list li {
    gap: 0;
    padding: 6px;
    font-size: 0;
  }

  .brand-phone {
    width: 170px;
    margin-left: -80px;
  }
}
</style>
