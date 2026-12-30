<script setup>
import BrandVisual from "@/components/Solutions/FeatureVisuals/BrandVisual.vue";
import ChecklistVisual from "@/components/Solutions/FeatureVisuals/ChecklistVisual.vue";
import CodeVisual from "@/components/Solutions/FeatureVisuals/CodeVisual.vue";
import FlowVisual from "@/components/Solutions/FeatureVisuals/FlowVisual.vue";
import HubVisual from "@/components/Solutions/FeatureVisuals/HubVisual.vue";
import PanelBarsVisual from "@/components/Solutions/FeatureVisuals/PanelBarsVisual.vue";
import ScanVisual from "@/components/Solutions/FeatureVisuals/ScanVisual.vue";
import ScoreTableVisual from "@/components/Solutions/FeatureVisuals/ScoreTableVisual.vue";

defineProps({
  slug: { type: String, required: true },
  features: { type: Array, required: true },
});

const VISUALS = {
  scan: ScanVisual,
  flow: FlowVisual,
  scoreTable: ScoreTableVisual,
  checklist: ChecklistVisual,
  code: CodeVisual,
  brand: BrandVisual,
  hub: HubVisual,
  panelBars: PanelBarsVisual,
};
</script>

<template>
  <section
    data-aos="fade-up"
    class="flex flex-col w-full h-auto gap-y-3 px-8 xls:px-8 2xls:px-0"
  >
    <h2 class="text-[#1AB24F] font-[500] text-[18px]">
      {{ $t("solutionPage.keyFeatures") }}
    </h2>
    <div class="feature-grid">
      <article
        v-for="(feature, index) in features"
        :key="index"
        class="feature-card"
      >
        <h3>{{ $t(`solutions.${slug}.keyFeatures.${index}.title`) }}</h3>
        <p class="feature-description">
          {{ $t(`solutions.${slug}.keyFeatures.${index}.description`) }}
        </p>
        <component
          :is="VISUALS[feature.visual]"
          :text-key="`solutions.${slug}.showcase.featureVisuals.${index}`"
          :feature="feature"
        />
      </article>
    </div>
  </section>
</template>

<style scoped>
.feature-grid {
  --card: #fff;
  --line: #e6eaee;
  --ink: #14212b;
  --muted: #7b8694;
  --panel: linear-gradient(160deg, #e9eff3, #f8fafb 70%);
  --window: #fff;
  --soft: #eef2f5;
  --faint: #c3ccd5;
  --navy: #195279;
  --green: #1ab24f;
  --low: #dff5e7;
  --low-ink: #117a36;
  --medium: #e2eef7;
  --medium-ink: #195279;
  --high: #fdeedd;
  --high-ink: #96500c;
  display: grid;
  gap: 24px;
}

.dark .feature-grid {
  --card: #1d1f23;
  --line: #2e3238;
  --ink: #fafafa;
  --muted: #9ca3af;
  --panel: linear-gradient(160deg, #24292f, #191b1f 70%);
  --window: #22262b;
  --soft: #30353c;
  --faint: #4a525c;
  --navy: #8fd0f5;
  --green: #3ddc84;
  --low: #17402a;
  --low-ink: #7be3a4;
  --medium: #1d3a4f;
  --medium-ink: #a5d8f7;
  --high: #46301a;
  --high-ink: #f7c48b;
}

.feature-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 6px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--card);
  box-shadow: 0 18px 40px -28px rgba(25, 82, 121, 0.35);
}

.feature-card h3 {
  padding: 20px 18px 0;
  color: var(--ink);
  font-size: 18px;
  font-weight: 500;
  line-height: 1.4;
}

.feature-description {
  max-width: 56ch;
  margin-bottom: 24px;
  padding: 8px 18px 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.65;
}

.solution-feature-visual {
  position: relative;
  height: 284px;
  margin-top: auto;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--panel);
  color: var(--ink);
  font-size: 13px;
  overflow: hidden;
}

@media (min-width: 900px) {
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .feature-grid {
    gap: 16px;
  }

  .feature-card h3 {
    padding: 16px 14px 0;
    font-size: 16px;
  }

  .feature-description {
    padding: 6px 14px 0;
    font-size: 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .feature-grid :deep(*),
  .feature-grid :deep(*::before) {
    animation: none !important;
  }
}
</style>

<style>
.solution-feature-visual b {
  font-weight: 500;
}

.solution-feature-visual svg {
  display: block;
}

.solution-feature-visual .check-badge {
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--green);
  color: var(--card);
}

.solution-feature-visual .check-badge svg {
  width: 11px;
  height: 11px;
}

.solution-feature-visual .avatar {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
}

.solution-feature-visual mark {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.solution-feature-visual .tone-low {
  background: var(--low);
  color: var(--low-ink);
}

.solution-feature-visual .tone-medium {
  background: var(--medium);
  color: var(--medium-ink);
}

.solution-feature-visual .tone-high {
  background: var(--high);
  color: var(--high-ink);
}

@media (max-width: 639px) {
  .solution-feature-visual mark {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>
