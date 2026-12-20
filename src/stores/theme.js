// stores/theme.js
import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useThemeStore = defineStore("theme", () => {
  const isDark = ref(false);

  const applyTheme = () => {
    const root = document.documentElement;
    const halamanTerang = window.location.pathname.startsWith("/product");
    root.classList.toggle("dark", isDark.value && !halamanTerang);
  };

  const loadTheme = () => {
    const saved = localStorage.getItem("isDark");
    isDark.value = saved === "true";
    applyTheme();
  };

  const toggleTheme = () => {
    isDark.value = !isDark.value;
    applyTheme();
    localStorage.setItem("isDark", isDark.value.toString());
  };

  watch(isDark, applyTheme);

  return { isDark, toggleTheme, loadTheme };
});
