<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import SolutionDashboard from "@/components/Solutions/SolutionDashboard.vue";

const props = defineProps({
  slug: { type: String, required: true },
  stats: { type: Array, required: true },
  dashboard: { type: Object, required: true },
});

const { tm, rt } = useI18n();

const statValues = computed(() => {
  const localizedValues = tm(
    `solutions.${props.slug}.showcase.overview.statValues`,
  );
  return props.stats.map((stat, index) =>
    Array.isArray(localizedValues) ? rt(localizedValues[index]) : stat.value,
  );
});
</script>

<template>
  <section data-aos="fade-up" class="px-8 xls:px-8 2xls:px-0">
    <div class="overview-panel">
      <div class="overview-copy">
        <p class="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px]">
          {{ $t("solutionPage.overview") }}
        </p>
        <h2 class="overview-title">
          {{ $t(`solutions.${slug}.showcase.overview.title`) }}
        </h2>
        <p class="overview-text">
          {{ $t(`solutions.${slug}.showcase.overview.description`) }}
        </p>
        <dl class="overview-stats">
          <div v-for="(statValue, index) in statValues" :key="index">
            <dt>{{ $t(`solutions.${slug}.overview.stats.${index}.label`) }}</dt>
            <dd>{{ statValue }}</dd>
          </div>
        </dl>
        <router-link to="/book-a-demo" class="overview-link">
          <span>{{ $t("solutionPage.showcase.bookDemo") }}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4 12h16M13 5l7 7-7 7" />
          </svg>
        </router-link>
      </div>
      <SolutionDashboard :slug="slug" :dashboard="dashboard" />
    </div>
  </section>
</template>

<style scoped>
.overview-panel {
  --surface: #ebeef0;
  --ink: #14212b;
  --text: #3f4b57;
  --muted: #66727f;
  --figure: #195279;
  --rule: #d3d9de;
  --window: #fff;
  --line: #e8ecef;
  --soft: #f5f7f8;
  --positive: #dff5e7;
  --positive-ink: #117a36;
  --caution: #fdeedd;
  --caution-ink: #96500c;
  display: grid;
  border-radius: 20px;
  background: var(--surface);
  overflow: hidden;
}

.dark .overview-panel {
  --surface: #1d1f23;
  --ink: #fafafa;
  --text: #c9d0d8;
  --muted: #9ca3af;
  --figure: #fafafa;
  --rule: #343840;
  --window: #17181a;
  --line: #2b2f35;
  --soft: #212429;
  --positive: #17402a;
  --positive-ink: #7be3a4;
  --caution: #46301a;
  --caution-ink: #f7c48b;
}

.overview-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 32px 24px;
}

.overview-title {
  margin: 12px 0 16px;
  color: var(--ink);
  font-size: 26px;
  font-weight: 500;
  line-height: 1.25;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.overview-text {
  max-width: 54ch;
  color: var(--text);
  font-size: 15px;
  line-height: 1.7;
}

.overview-stats {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: space-between;
  gap: 10px;
  max-width: 520px;
  margin: 28px 0 0;
  padding-top: 20px;
  border-top: 1px solid var(--rule);
}

.overview-stats div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 4px;
}

.overview-stats dd {
  margin: 0;
  color: var(--figure);
  font-size: 26px;
  font-weight: 500;
  line-height: 1.2;
}

.overview-stats dt {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.45;
}

.overview-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 10px;
  margin-top: 28px;
  padding: 6px 0;
  color: var(--ink);
  font-size: 17px;
  font-weight: 500;
}

.overview-link svg {
  width: 18px;
  height: 18px;
  transition: transform 0.2s ease;
}

.overview-link:hover svg {
  transform: translateX(4px);
}

.overview-link:focus-visible {
  outline: 2px solid #1ab24f;
  outline-offset: 4px;
  border-radius: 4px;
}

@media (min-width: 640px) {
  .overview-copy {
    padding: 40px;
  }

  .overview-title {
    font-size: 32px;
  }

  .overview-text {
    font-size: 16px;
  }

  .overview-stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .overview-stats dd {
    font-size: 32px;
  }

  .overview-stats dt {
    font-size: 14px;
  }
}

@media (min-width: 1100px) {
  .overview-panel {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1fr);
  }

  .overview-copy {
    padding: 48px;
  }

  .overview-title {
    font-size: 38px;
  }
}
</style>
