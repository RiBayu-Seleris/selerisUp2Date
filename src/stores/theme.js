// stores/theme.js
import { defineStore } from "pinia";
import { ref, watch } from "vue";

const SHARED_THEME_COOKIE = "seleris-theme";
const SHARED_COOKIE_DOMAIN = "seleris.ai";
const SHARED_THEME_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

const isOnSharedDomain = () => {
  const host = window.location.hostname;
  return (
    host === SHARED_COOKIE_DOMAIN || host.endsWith(`.${SHARED_COOKIE_DOMAIN}`)
  );
};

export const useThemeStore = defineStore("theme", () => {
  const isDark = ref(false);

  const applyTheme = () => {
    const root = document.documentElement;
    const halamanTerang = window.location.pathname.startsWith("/product");
    root.classList.toggle("dark", isDark.value && !halamanTerang);
  };

  const shareTheme = () => {
    if (!isOnSharedDomain()) return;
    document.cookie = [
      `${SHARED_THEME_COOKIE}=${isDark.value ? "dark" : "light"}`,
      `domain=${SHARED_COOKIE_DOMAIN}`,
      "path=/",
      `max-age=${SHARED_THEME_MAX_AGE_SECONDS}`,
      "secure",
      "samesite=lax",
    ].join("; ");
  };

  const loadTheme = () => {
    const saved = localStorage.getItem("isDark");
    isDark.value = saved === "true";
    applyTheme();
    shareTheme();
  };

  const toggleTheme = () => {
    isDark.value = !isDark.value;
    applyTheme();
    localStorage.setItem("isDark", isDark.value.toString());
    shareTheme();
  };

  watch(isDark, applyTheme);

  return { isDark, toggleTheme, loadTheme };
});
