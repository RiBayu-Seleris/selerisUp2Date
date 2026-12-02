<script setup>
import { useRoute } from "vue-router";
import { useSidebarStore } from "@/stores/sidebar";

const route = useRoute();
const sidebar = useSidebarStore();

const props = defineProps({
  href: {
    type: String,
    required: true,
  },
  target: {
    type: String,
    default: "_self",
  },
});

const isExternal = (url) => /^https?:\/\//.test(url);

const naikJikaSama = () => {
  if (route.path !== props.href) return;
  sidebar.close();
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<template>
  <a
    v-if="isExternal(href)"
    :href="href"
    :target="target"
    rel="noopener noreferrer"
    class="relative inline-block justify-start text-start"
  >
    <slot />
  </a>

  <router-link
    v-else
    :to="href"
    :target="target"
    :class="[
      'relative inline-block justify-start text-start',
      route.path === href ? 'text-[#18AB53] dark:text-[#EEEEEE]' : '',
    ]"
    @click="naikJikaSama"
  >
    <slot />
  </router-link>
</template>
