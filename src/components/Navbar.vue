<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";

import Logo from "@/assets/images/logo.png";
import DarkLogo from "@/assets/images/darklogo.png";
import MenuNav from "@/components/MenuNav.vue";
import MenuIcon from "@/components/icons/MenuIcon.vue";
import ThemeToggle from "@/components/reusable/ThemeToggle.vue";
import LanguageSwitcher from "@/components/reusable/LanguageSwitcher.vue";
import { useSidebarStore } from "@/stores/sidebar";

const sidebarStore = useSidebarStore();
const route = useRoute();
const isScrolled = ref(false);

const naikKeAtas = () => {
  if (route.path === "/") window.scrollTo({ top: 0, behavior: "smooth" });
};

// Diredam dengan requestAnimationFrame supaya pembaruannya paling banyak
// sekali per gambar layar. Ini penting sejak situs memakai smooth scroll:
// halaman digeser tiap frame, jadi kejadian gulir datang jauh lebih sering
// daripada saat memakai gulir biasa.
let idFrame = null;
const handleScroll = () => {
  if (idFrame) return;
  idFrame = requestAnimationFrame(() => {
    // Ambangnya HARUS sama dengan MenuNav.vue. Bingkai dan jarak menunya
    // menyempit bersamaan; kalau angkanya beda, di antara kedua ambang itu
    // bingkainya sudah sempit sementara menunya masih lebar, dan menunya
    // mendesak logo.
    isScrolled.value = window.scrollY > 50;
    idFrame = null;
  });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  if (idFrame) cancelAnimationFrame(idFrame);
});
</script>

<template>
  <div
    :class="[
      'fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in flex justify-center',
      isScrolled ? 'pt-6 px-8 ' : 'bg-transparent py-5',
    ]"
  >
    <div
      class="hidden lg:flex items-center w-full max-w-[1440px] h-auto px-8 lg:px-6 xl:px-8 xls:px-8 2xls:px-0 transition-all duration-500 ease-in"
      :class="[
        isScrolled
          ? 'bg-white py-2 xls:px-8 2xls:px-8 rounded-[10px] dark:bg-[#17181A]/50 dark:backdrop-blur-sm dark:border-[0.5px] border-[0.5px] border-[#DEDEDE] dark:border-[#FAFAFA]/30'
          : 'bg-transparent',
      ]"
    >
      <div class="shrink-0">
        <router-link to="/" @click="naikKeAtas">
          <div class="flex w-full items-center">
            <img
              :src="Logo"
              alt="Logo"
              class="w-[117px] h-[56px] object-contain dark:hidden"
            />
            <img
              :src="DarkLogo"
              alt="Dark Logo"
              class="w-[117px] h-[56px] object-contain hidden dark:block"
            />
          </div>
        </router-link>
      </div>

      <div class="flex items-center flex-1 min-w-0">
        <nav class="hidden lg:flex items-center w-full justify-center">
          <MenuNav />
        </nav>
      </div>

      <div class="shrink-0 flex justify-end items-center gap-2 xl:gap-3">
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
    </div>

    <div
      class="flex lg:hidden flex-row w-full h-auto justify-between transition-all duration-500 ease-in"
      :class="[
        isScrolled
          ? 'px-4 md:px-10 bg-white py-2 rounded-[10px] dark:bg-[#17181A] dark:border border-[0.5px] border-[#DEDEDE] dark:border-[#FAFAFA]/30'
          : 'px-6 sm:px-8 bg-transparent',
      ]"
    >
      <router-link
        to="/"
        class="w-auto lg:w-[40%] h-auto flex"
        @click="naikKeAtas"
      >
        <img
          :src="Logo"
          alt="Logo"
          class="w-[80px] h-[56px] object-contain dark:hidden"
        />

        <img
          :src="DarkLogo"
          alt="Dark Logo"
          class="w-[80px] h-[56px] object-contain hidden dark:block"
        />
      </router-link>
      <div class="w-[60%] h-auto flex items-center flex-row justify-end">
        <div class="w-auto h-10 flex items-center justify-end gap-2 sm:gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
        <div
          class="w-auto h-auto ml-4 sm:ml-8 lg:ml-0 flex items-center justify-end p-[1px] dark:bg-gradient-to-r dark:from-[#17181A] dark:from-45% dark:to-[#565656] rounded-lg"
        >
          <button
            type="button"
            id="sidebarOpenButton"
            :aria-label="$t('common.openMenu')"
            class="bg-white dark:bg-[#323232] p-2 rounded-lg shadow-md text-[#1AB24F] dark:text-[#FAFAFA]"
            @click="sidebarStore.open"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
