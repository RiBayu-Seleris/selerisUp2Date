<script setup>
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import DashboardReadings from "@/components/Solutions/Dashboard/DashboardReadings.vue";
import DashboardSubject from "@/components/Solutions/Dashboard/DashboardSubject.vue";
import DashboardSummary from "@/components/Solutions/Dashboard/DashboardSummary.vue";
import { useDashboardReveal } from "@/composables/useDashboardReveal";

const props = defineProps({
  slug: { type: String, required: true },
  dashboard: { type: Object, required: true },
});

const { t, tm, rt } = useI18n();
const dashboardRef = ref(null);

const textKey = computed(() => `solutions.${props.slug}.showcase.dashboard`);

const textList = (name) =>
  computed(() => tm(`${textKey.value}.${name}`).map((message) => rt(message)));

const actions = textList("actions");

const readingCount = props.dashboard.rows.length;
const scoreStep = readingCount;
const verdictStep = readingCount + 1;

const revealedCount = useDashboardReveal(dashboardRef, {
  totalSteps: readingCount + 2,
  readingSteps: readingCount,
});

const brand = computed(() => t("solutionPage.showcase.brand"));
</script>

<template>
  <div ref="dashboardRef" class="dashboard" aria-hidden="true">
    <p class="dashboard-bar">
      <i>{{ brand.charAt(0) }}</i><b>{{ brand }}</b>
      <span>{{ t(`${textKey}.app`) }}</span>
    </p>
    <div class="dashboard-body">
      <div>
        <p class="dashboard-title">{{ t(`${textKey}.title`) }}</p>
        <p class="dashboard-muted">{{ t(`${textKey}.subtitle`) }}</p>
      </div>
      <DashboardSubject
        class="dashboard-box"
        :text-key="textKey"
        :reading-count="readingCount"
        :revealed-count="revealedCount"
      />
      <DashboardReadings
        class="dashboard-box"
        :text-key="textKey"
        :rows="dashboard.rows"
        :revealed-count="revealedCount"
      />
      <DashboardSummary
        class="dashboard-box"
        :text-key="textKey"
        :score-percent="dashboard.scorePercent"
        :is-score-revealed="scoreStep < revealedCount"
        :is-verdict-revealed="verdictStep < revealedCount"
      />
      <p class="dashboard-actions">
        <span v-for="action in actions" :key="action">{{ action }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  min-width: 0;
  margin: 0 0 24px 16px;
  border-radius: 12px 0 0 12px;
  background: var(--window);
  color: var(--ink);
  font-size: 13px;
  line-height: 1.5;
  overflow: hidden;
}

.dashboard b {
  font-weight: 500;
}

.dashboard-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--line);
}

.dashboard-bar i {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: #1ab24f;
  color: #fff;
  font-size: 13px;
  font-style: normal;
  font-weight: 600;
}

.dashboard-bar span {
  padding-left: 10px;
  border-left: 1px solid var(--line);
  color: var(--muted);
}

.dashboard-body {
  display: grid;
  gap: 14px;
  padding: 18px 16px 20px;
}

.dashboard-title {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.dashboard-muted {
  color: var(--muted);
}

.dashboard-box {
  border: 1px solid var(--line);
  border-radius: 10px;
}

.dashboard-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.dashboard-actions span {
  padding: 9px 16px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-weight: 500;
}

.dashboard-actions span:first-child {
  border-color: transparent;
  background: #117a36;
  color: #fff;
}

@media (max-width: 639px) {
  .dashboard {
    margin-left: 10px;
  }

  .dashboard-body {
    padding-inline: 12px;
  }
}

@media (min-width: 640px) {
  .dashboard {
    margin: 0 0 32px 40px;
    font-size: 14px;
  }

  .dashboard-bar,
  .dashboard-body {
    padding-inline: 24px;
  }

  .dashboard-title {
    font-size: 24px;
  }
}

@media (min-width: 1100px) {
  .dashboard {
    margin: 32px 0;
  }
}
</style>
