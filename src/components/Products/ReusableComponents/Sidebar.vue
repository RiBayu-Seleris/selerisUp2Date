<script setup>
import { computed, ref, watch } from "vue";
import { useSidebarStore } from "@/stores/sidebar";
import { useRoute } from "vue-router";
import MenuIconClose from "@/components/icons/CloseIcon.vue";
import Navlink from "@productComponents/NavLink.vue";

import { aboutList } from "@/Data/AboutList";
import { productList } from "@/Data/ProductList";
import { technologyList } from "@/Data/TechnologyList";
import { usecaseList } from "@/Data/UseCaseList";
import { industryList } from "@/Data/IndustryList";
import { ccMenu } from "@/Data/Products/CreditCover/CCMenu";

const sidebar = useSidebarStore();
const route = useRoute();

// Tutup saat pindah halaman
watch(
  () => route.fullPath,
  () => {
    sidebar.close();
  },
);

// Dropdown toggle
const isProductOpen = ref(false);
const isTechnologyOpen = ref(false);

const handleProduct = () => {
  isProductOpen.value = !isProductOpen.value;
  isTechnologyOpen.value = false;
};
const handleTechnology = () => {
  isTechnologyOpen.value = !isTechnologyOpen.value;
  isProductOpen.value = false;
};

const titleSidebar = () => {
  if (route.path === "/product/assure") {
    return "Assure";
  }
  if (route.path === "/product/credit-cover") {
    return "Seleris Credit Cover";
  }
  if (route.path === "/product/shield") {
    return "Shield";
  }
  if (route.path === "/product/health-care") {
    return "Seleris Care";
  }
  if (route.path === "/product/seleris-credit") {
    return "Seleris Credit";
  }
  return "";
};

const defaultProductMenu = [
  {
    href: "#hero",
    labelKey: "nav.product_items.home",
  },
  {
    href: "#about",
    labelKey: "nav.product_items.about",
  },
  {
    href: "#testimonial",
    labelKey: "nav.product_items.testimonial",
  },
  {
    href: "#faq",
    labelKey: "nav.product_items.faq",
  },
  {
    href: "/contact",
    labelKey: "nav.product_items.contact",
  },
];

const creditProductMenu = [
  {
    href: "#hero",
    labelKey: "nav.product_items.home",
  },
  {
    href: "#about",
    labelKey: "nav.product_items.product",
  },
  {
    href: "#technology",
    labelKey: "nav.product_items.technology",
  },
  {
    href: "#whyus",
    labelKey: "nav.product_items.whyUs",
  },
  {
    href: "/contact",
    labelKey: "nav.product_items.contact",
  },
];

const isSelerisCredit = ref(route.path === "/product/seleris-credit");
const isCreditCover = computed(() => route.path === "/product/credit-cover");
const productMenu = computed(() =>
  isCreditCover.value ? ccMenu : defaultProductMenu,
);
</script>

<template>
  <transition name="fade">
    <div
      v-if="sidebar.isOpen"
      class="fixed inset-0 z-50 flex flex-col transition-all duration-300 overflow-y-auto"
    >
      <div class="absolute inset-0 bg-black/50" @click="sidebar.close"></div>

      <transition name="slide" appear>
        <div class="ml-auto w-full h-auto px-4 pt-6">
          <div
            class="w-full h-full bg-white dark:bg-[#17181A] relative z-50 flex flex-col items-center py-6 px-5 rounded-xl"
          >
            <div
              class="flex flex-row w-full h-auto justify-between items-center"
            >
              <div class="w-[80%] h-auto">
                <p
                  class="text-[#195279] dark:text-[#FAFAFA] font-semibold text-md md:text-[1.7rem]"
                >
                  {{ titleSidebar() }}
                </p>
              </div>
              <div class="w-[20%] h-auto flex justify-end">
                <button
                  aria-label="Sidebar Close Product"
                  type="button"
                  id="sidebar-button"
                  @click="sidebar.close"
                  class="ml-auto text-2xl font-bold text-gray-700 hover:text-black dark:text-[#FAFAFA]"
                >
                  <MenuIconClose />
                </button>
              </div>
            </div>
            <nav
              v-if="isSelerisCredit"
              class="w-full flex flex-wrap mt-8 text-lg font-semibold text-gray-800 gap-y-2"
            >
              <div
                class="w-full h-auto"
                v-for="(menuDefault, index) in creditProductMenu"
                :key="index"
              >
                <Navlink class="text-[11pt]" :href="menuDefault.href">
                  {{ $t(menuDefault.labelKey) }}
                </Navlink>
              </div>
            </nav>
            <nav
              v-else
              class="w-full flex flex-wrap mt-8 text-lg font-semibold text-gray-800 gap-y-2"
            >
              <div
                class="w-full h-auto"
                v-for="(menuDefault, index) in productMenu"
                :key="index"
                @click="isCreditCover && sidebar.close()"
              >
                <Navlink class="text-[11pt]" :href="menuDefault.href">
                  {{ $t(menuDefault.labelKey) }}
                </Navlink>
              </div>
              <a
                v-if="isCreditCover"
                href="/book-a-demo"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-4 w-full inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-lg bg-[#E84C7F] text-white text-[14px] font-medium"
              >
                {{ $t("products.shared.bookDemo") }}
              </a>
            </nav>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease-in-out;
}
.slide-enter-from {
  transform: translateX(100%);
}
.slide-enter-to {
  transform: translateX(0%);
}
.slide-leave-from {
  transform: translateX(0%);
}
.slide-leave-to {
  transform: translateX(100%);
}
</style>
