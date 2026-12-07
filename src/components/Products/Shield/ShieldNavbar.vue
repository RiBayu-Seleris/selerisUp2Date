<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import NavLink from "@productComponents/NavLink.vue";
import LanguageSwitcher from "@/components/reusable/LanguageSwitcher.vue";
import MenuIcon from "@/components/icons/MenuIcon.vue";
import ShieldPlayIcon from "@/components/Products/Shield/ShieldPlayIcon.vue";
import { useSidebarStore } from "@/stores/sidebar";
import logo from "@/assets/Products/images/Logo/Shield-Logo-Color.png";
import { SHIELD_PLAY_STORE } from "@/Data/Products/Shield/ShieldLinks.js";

const sidebarStore = useSidebarStore();

const menu = [
  { href: "#hero", labelKey: "nav.product_items.home" },
  { href: "#about", labelKey: "nav.product_items.about" },
  { href: "#testimonial", labelKey: "nav.product_items.testimonial" },
  { href: "#faq", labelKey: "nav.product_items.faq" },
  { href: "/contact", labelKey: "nav.product_items.contact" },
];

const active = ref("#hero");
const isScrolled = ref(false);
let observer = null;
let idFrame = null;

const cekGulir = () => {
  if (idFrame) return;
  idFrame = requestAnimationFrame(() => {
    isScrolled.value = window.scrollY > 50;
    idFrame = null;
  });
};

onMounted(() => {
  isScrolled.value = window.scrollY > 50;
  window.addEventListener("scroll", cekGulir, { passive: true });

  const ids = menu.filter((m) => m.href.startsWith("#")).map((m) => m.href);
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = `#${entry.target.id}`;
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  for (const id of ids) {
    const el = document.querySelector(id);
    if (el) observer.observe(el);
  }
});

onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener("scroll", cekGulir);
  if (idFrame) cancelAnimationFrame(idFrame);
});
</script>

<template>
  <div
    class="shield-nav flex justify-center transition-all duration-500 ease-in"
    :class="isScrolled ? 'pt-6 px-8' : 'py-5'"
  >
    <div
      class="shield-nav__bar flex w-full max-w-[1440px] items-center transition-all duration-500 ease-in"
      :class="
        isScrolled
          ? 'bg-white py-2 px-4 md:px-10 lg:px-6 xl:px-8 rounded-[10px] border-[0.5px] border-[#DEDEDE]'
          : 'bg-transparent px-8'
      "
    >
      <router-link
        to="/product/shield"
        class="shrink-0 flex h-14 items-center"
        aria-label="Shield"
      >
        <img
          :src="logo"
          alt="Shield"
          class="h-[32px] lg:h-[40px] w-auto object-contain"
        />
      </router-link>

      <nav class="hidden lg:flex flex-1 min-w-0 items-center justify-center">
        <ul class="flex items-center gap-6 xl:gap-9">
          <li v-for="item in menu" :key="item.href">
            <NavLink
              :href="item.href"
              class="shield-nav__link text-[14px] xl:text-[15px] transition-colors duration-300"
              :class="
                active === item.href
                  ? 'text-[#009EE5] is-active'
                  : 'text-[#434750] hover:text-[#009EE5]'
              "
            >
              {{ $t(item.labelKey) }}
            </NavLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto shrink-0 flex items-center gap-3 lg:gap-2 xl:gap-3">
        <LanguageSwitcher />
        <a
          :href="SHIELD_PLAY_STORE"
          target="_blank"
          rel="noopener noreferrer"
          class="shield-nav__cta hidden lg:inline-flex items-center gap-2 h-10 xl:h-11 px-4 xl:px-5 rounded-full text-white text-[13px] xl:text-[14px] font-medium"
        >
          <ShieldPlayIcon class="w-[14px] h-[14px]" />
          {{ $t("products.shield.landing.downloadApp") }}
        </a>
        <button
          aria-label="Open Sidebar Page Product"
          type="button"
          id="sidebar-button"
          class="lg:hidden bg-white p-2 rounded-lg shadow-md text-[#0071E7]"
          @click="sidebarStore.open"
        >
          <MenuIcon />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shield-nav__cta {
  background-image: linear-gradient(90deg, #12c7e0 0%, #05a5f4 100%);
  box-shadow: 0 8px 20px -10px rgba(5, 165, 244, 0.7);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.shield-nav__cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px -10px rgba(5, 165, 244, 0.85);
}

.shield-nav :deep(.text-\[\#1AB24F\]) {
  color: #009ee5;
}

.shield-nav__link {
  position: relative;
}

.shield-nav__link::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -6px;
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: #009ee5;
  transform: translateX(-50%) scale(0);
  transition: transform 0.3s ease;
}

.shield-nav__link.is-active::after {
  transform: translateX(-50%) scale(1);
}
</style>
