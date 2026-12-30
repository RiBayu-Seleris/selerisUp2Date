<script setup>
import { computed, defineAsyncComponent } from "vue";
import { useRoute } from "vue-router";
import SolutionAsk from "@/components/Solutions/SolutionAsk.vue";
import SolutionBenefits from "@/components/Solutions/SolutionBenefits.vue";
import SolutionCta from "@/components/Solutions/SolutionCta.vue";
import SolutionGlobe from "@/components/Solutions/SolutionGlobe.vue";
import SolutionHero from "@/components/Solutions/SolutionHero.vue";
import SolutionKeyFeatures from "@/components/Solutions/SolutionKeyFeatures.vue";
import SolutionOverview from "@/components/Solutions/SolutionOverview.vue";
import { SolutionLists } from "@/Data/SolutionLists";
import { SOLUTION_SHOWCASES } from "@/Data/SolutionShowcases";

const LegacySolution = defineAsyncComponent(
  () => import("@/views/Solutions.vue"),
);

const route = useRoute();
const slug = computed(() => route.params.slug);
const showcase = computed(() => SOLUTION_SHOWCASES[slug.value]);
const stats = computed(
  () =>
    SolutionLists.find((solution) => solution.slug === slug.value)?.overview
      .stats ?? [],
);
</script>

<template>
  <div
    v-if="showcase"
    :key="slug"
    class="dark:bg-[#17181A] w-full h-auto flex flex-col gap-y-10"
  >
    <SolutionHero :slug="slug" />
    <div class="w-full h-auto flex flex-col gap-y-10">
      <SolutionAsk :slug="slug" />
      <SolutionOverview
        :slug="slug"
        :stats="stats"
        :dashboard="showcase.dashboard"
      />
      <SolutionKeyFeatures :slug="slug" :features="showcase.keyFeatures" />
      <SolutionGlobe
        :slug="slug"
        :mode="showcase.globe.mode"
        :feature-count="showcase.globe.featureCount"
      />
      <SolutionBenefits :slug="slug" :scenes="showcase.benefitScenes" />
      <SolutionCta :slug="slug" />
    </div>
  </div>
  <LegacySolution v-else />
</template>
