<script setup>
import { computed, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import Navlink from "@/components/Navlink.vue";
import { partnershipMenuList } from "@/Data/NavMenu";
import { isPartnershipItemActive } from "@/Data/PartnershipList";

const MENU_ID = "partnership-menu";

const route = useRoute();
const menuItem = ref(null);
const trigger = ref(null);
const isOpen = ref(false);
let triggerPointerType = "";

const isItemActive = (item) => isPartnershipItemActive(item, route.path);
const isSectionActive = computed(() => partnershipMenuList.some(isItemActive));

const openMenu = () => {
  isOpen.value = true;
};

const closeMenu = () => {
  isOpen.value = false;
};

const hasKeyboardFocusInside = () => {
  const focusedElement = document.activeElement;
  if (!menuItem.value?.contains(focusedElement)) return false;
  return focusedElement.matches(":focus-visible");
};

const handlePointerEnter = (event) => {
  if (event.pointerType === "mouse") openMenu();
};

const handlePointerLeave = (event) => {
  if (event.pointerType !== "mouse") return;
  if (hasKeyboardFocusInside()) return;
  closeMenu();
};

const rememberTriggerPointer = (event) => {
  triggerPointerType = event.pointerType;
};

const handleTriggerClick = () => {
  const isMouseClick = triggerPointerType === "mouse";
  triggerPointerType = "";
  if (isMouseClick) {
    openMenu();
    return;
  }
  isOpen.value = !isOpen.value;
};

const closeWithEscape = () => {
  if (!isOpen.value) return;
  closeMenu();
  trigger.value?.focus();
};

const closeWhenFocusLeaves = (event) => {
  if (menuItem.value?.contains(event.relatedTarget)) return;
  closeMenu();
};

const closeOnOutsidePointer = (event) => {
  if (menuItem.value?.contains(event.target)) return;
  closeMenu();
};

watch(isOpen, (isMenuOpen) => {
  if (isMenuOpen) {
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return;
  }
  document.removeEventListener("pointerdown", closeOnOutsidePointer);
});

watch(() => route.fullPath, closeMenu);

onUnmounted(() => {
  document.removeEventListener("pointerdown", closeOnOutsidePointer);
});
</script>

<template>
  <li
    ref="menuItem"
    class="relative list-none"
    @pointerenter="handlePointerEnter"
    @pointerleave="handlePointerLeave"
    @focusout="closeWhenFocusLeaves"
    @keydown.esc="closeWithEscape"
  >
    <button
      ref="trigger"
      type="button"
      class="relative inline-flex cursor-pointer items-center rounded-md font-[500] text-[12pt] lg:text-[10pt] xl:text-[12pt] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AB24F] dark:focus-visible:outline-[#3DDC84]"
      :aria-expanded="isOpen ? 'true' : 'false'"
      :aria-controls="MENU_ID"
      @pointerdown="rememberTriggerPointer"
      @click="handleTriggerClick"
    >
      <span
        class="text-animate-hover dark:dark-text-animate-hover"
        :class="isSectionActive ? 'text-[#18AB53] dark:text-[#EEEEEE]' : ''"
      >
        {{ $t("nav.partnership") }} <span aria-hidden="true">▾</span>
      </span>
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out motion-reduce:transition-none"
      enter-from-class="translate-y-1 opacity-0"
      leave-active-class="transition duration-100 ease-in motion-reduce:transition-none"
      leave-to-class="translate-y-1 opacity-0"
    >
      <div
        v-show="isOpen"
        :id="MENU_ID"
        class="absolute right-0 top-full z-50 pt-8"
      >
        <div
          class="w-full h-auto p-[1px] dark:bg-gradient-to-r dark:from-[#565656]/0 dark:to-[#BCBCBC]/50 rounded-2xl shadow-lg"
        >
          <div
            class="flex flex-col w-[330px] bg-white p-2 rounded-2xl shadow-lg gap-1 dark:bg-[#1D2426]"
          >
            <Navlink
              v-for="item in partnershipMenuList"
              :key="item.key"
              :href="item.url"
              class="group w-full rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1AB24F] dark:focus-visible:outline-[#3DDC84]"
            >
              <span
                class="flex items-center gap-3.5 w-full rounded-xl px-3 py-3 transition-colors duration-200"
                :class="
                  isItemActive(item)
                    ? 'bg-[#1AB24F]/[0.08] dark:bg-white/[0.06]'
                    : 'group-hover:bg-[#F3F4F6] dark:group-hover:bg-white/[0.05]'
                "
              >
                <span
                  class="w-10 h-10 shrink-0 rounded-[10px] p-2.5 flex items-center justify-center transition-colors duration-200"
                  :class="
                    item.isNew
                      ? 'bg-[#1AB24F]/[0.12] text-[#159447] dark:bg-[#1AB24F]/20 dark:text-[#5EE38F]'
                      : 'bg-[#F3F4F6] text-[#6B7280] group-hover:text-[#159447] dark:bg-white/[0.06] dark:text-[#C9C9C9]'
                  "
                >
                  <component :is="item.icon" />
                </span>
                <span class="flex flex-col min-w-0 flex-1">
                  <span
                    class="text-[15px] font-[600] text-[#1F2937] dark:text-[#FAFAFA] leading-tight"
                    >{{ $t(`nav.partnership_items.${item.key}.title`) }}</span
                  >
                  <span
                    class="text-[12.5px] font-[400] text-[#6B7280] dark:text-[#A3A3A3] mt-1 leading-snug"
                    >{{ $t(`nav.partnership_items.${item.key}.desc`) }}</span
                  >
                </span>
                <span
                  v-if="item.isNew"
                  class="shrink-0 self-start mt-0.5 rounded-full bg-[#1AB24F] px-2 py-[3px] text-[10px] font-[700] tracking-[0.06em] text-white"
                  >{{ $t("nav.newBadge") }}</span
                >
              </span>
            </Navlink>
          </div>
        </div>
      </div>
    </Transition>
  </li>
</template>
