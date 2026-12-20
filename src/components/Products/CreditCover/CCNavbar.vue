<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import NavLink from "@productComponents/NavLink.vue";
import LanguageSwitcher from "@/components/reusable/LanguageSwitcher.vue";
import MenuIcon from "@/components/icons/MenuIcon.vue";
import { useSidebarStore } from "@/stores/sidebar";
import { ccMenu } from "@/Data/Products/CreditCover/CCMenu";
import logoWhite from "@/assets/Products/images/Logo/CC-Logo.png";
import logoColor from "@/assets/Products/images/Logo/CC-Logo-Color.png";

const sidebarStore = useSidebarStore();
const isScrolled = ref(false);

const updateScroll = () => {
  isScrolled.value = window.scrollY > 10;
};

onMounted(() => {
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateScroll);
});
</script>

<template>
  <div
    class="w-full border-b-[0.5px] transition-[background-color,border-color,padding] duration-300"
    :class="
      isScrolled
        ? 'bg-[#FDFDFD] border-[#DEDEDE] shadow-sm'
        : 'bg-transparent border-transparent pt-3 lg:pt-5'
    "
  >
    <div
      class="flex lg:grid lg:grid-cols-[1fr_auto_1fr] w-full max-w-[1440px] mx-auto items-center gap-4 lg:gap-3 xl:gap-4 px-8 lg:px-6 xl:px-12 xls:px-16 h-[72px]"
    >
      <router-link
        to="/product/credit-cover"
        class="shrink-0 lg:justify-self-start"
        aria-label="Seleris Credit Cover"
      >
        <img
          :src="isScrolled ? logoColor : logoWhite"
          alt="Seleris Credit Cover"
          class="h-[36px] lg:h-[40px] w-auto object-contain"
        />
      </router-link>

      <nav class="hidden lg:flex justify-center">
        <ul
          class="flex items-center gap-3 xl:gap-6 xls:gap-8 rounded-[40px] border-[0.5px] px-4 xl:px-6 xls:px-8 py-3 text-[14px] xl:text-[15px] whitespace-nowrap transition-colors duration-300"
          :class="
            isScrolled
              ? 'border-transparent text-[#4B5563]'
              : 'border-white/60 bg-white/20 text-[#FAFAFA]'
          "
        >
          <li v-for="item in ccMenu" :key="item.href">
            <NavLink :href="item.href">{{ $t(item.labelKey) }}</NavLink>
          </li>
        </ul>
      </nav>

      <div
        class="ml-auto shrink-0 flex items-center gap-3 lg:gap-2 xl:gap-3 lg:justify-self-end"
      >
        <LanguageSwitcher />
        <a
          href="/book-a-demo"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden lg:inline-flex items-center justify-center h-10 xl:h-11 px-3 xl:px-5 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors duration-300"
          :class="
            isScrolled
              ? 'bg-[#E84C7F] text-white hover:bg-[#D13A6C]'
              : 'bg-white text-[#E84C7F] hover:bg-[#FDECF2]'
          "
        >
          {{ $t("products.shared.bookDemo") }}
        </a>
        <button
          aria-label="Open Sidebar Page Product"
          type="button"
          id="sidebar-button"
          class="lg:hidden bg-white p-2 rounded-lg shadow-sm text-[#E84C7F]"
          @click="sidebarStore.open"
        >
          <MenuIcon />
        </button>
      </div>
    </div>
  </div>
</template>
