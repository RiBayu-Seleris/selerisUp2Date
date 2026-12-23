<script setup>
import { onBeforeUnmount, onMounted, watchEffect } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import HeroSection from "@/components/Partnership/HeroSection.vue";
import PartnershipBenefits from "@/components/Partnership/PartnershipBenefits.vue";
import PartnershipClosingCta from "@/components/Partnership/PartnershipClosingCta.vue";
import PartnershipOtherOptions from "@/components/Partnership/PartnershipOtherOptions.vue";
import PartnershipPaths from "@/components/Partnership/PartnershipPaths.vue";
import PartnershipSteps from "@/components/Partnership/PartnershipSteps.vue";
import { usePageMeta } from "@/composables/usePageMeta";
import { PARTNERSHIP_PAGE_PATH } from "@/Data/PartnershipList";
import { scrollToSection } from "@/utils/scrollToSection";

const { t } = useI18n();
const route = useRoute();

const pageTitle = () => `Seleris | ${t("partnershipPage.seo.title")}`;

usePageMeta(() => ({
  title: pageTitle(),
  description: t("partnershipPage.seo.description"),
  path: PARTNERSHIP_PAGE_PATH,
}));

watchEffect(() => {
  document.title = pageTitle();
});

const scrollToRouteHash = () => {
  if (!route.hash) return;
  scrollToSection(decodeURIComponent(route.hash.slice(1)), { smooth: false });
};

onMounted(() => {
  document.addEventListener("seleris:content-ready", scrollToRouteHash);
});

onBeforeUnmount(() => {
  document.removeEventListener("seleris:content-ready", scrollToRouteHash);
});
</script>

<template>
  <div class="partnership-page relative z-10">
    <HeroSection />
    <PartnershipBenefits />
    <PartnershipPaths />
    <PartnershipSteps />
    <PartnershipOtherOptions />
    <PartnershipClosingCta />
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .partnership-page :deep([data-aos]) {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
