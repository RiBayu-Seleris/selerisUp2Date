<script setup>
import { ref } from "vue";
import { productList } from "@/Data/ProductList";
import Navlink from "@/components/Navlink.vue";

defineProps({
  title: {
    type: String,
    required: true,
  },
  target: {
    type: String,
    default: "_self",
  },
});

const half = Math.ceil(productList.length / 2);
const columns = [productList.slice(0, half), productList.slice(half)];

const showUnderConstructionModal = ref(false);
</script>

<template>
  <div class="flex flex-col">
    <p
      class="text-[#195279] dark:text-[#FAFAFA] text-[24px] lg:text-[20px] xl:text-[22px] font-medium"
    >
      {{ title }}
    </p>
    <div class="flex gap-x-7 sm:gap-x-10 lg:gap-x-8 xl:gap-x-10">
      <div
        v-for="(column, columnIndex) in columns"
        :key="columnIndex"
        class="flex flex-col"
      >
        <component
          :is="product.url ? Navlink : 'button'"
          v-for="product in column"
          :key="product.name"
          v-bind="
            product.url ? { href: product.url, target } : { type: 'button' }
          "
          class="pt-3.5 xl:pt-4 text-left"
          @click="product.url || (showUnderConstructionModal = true)"
        >
          <span
            class="flex items-center gap-2 xl:gap-2.5 whitespace-nowrap text-[16px] xl:text-[18px] text-[#B8B8B8]"
          >
            <span
              class="flex items-center justify-center shrink-0 w-[26px] h-[26px] xl:w-[30px] xl:h-[30px] rounded-[7px] xl:rounded-lg bg-[color:var(--tile)] dark:bg-white/[0.92]"
              :style="{ '--tile': product.color + '1A' }"
            >
              <img
                :src="`/assets/images/product-icon/${product.icon}`"
                alt=""
                class="w-[18px] h-[18px] xl:w-5 xl:h-5 object-contain"
              />
            </span>
            {{ product.name }}
          </span>
        </component>
      </div>
    </div>
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-200 ease-out"
        leave-active-class="transition-opacity duration-150 ease-in"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showUnderConstructionModal"
          class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          @click.self="showUnderConstructionModal = false"
        >
          <div
            class="relative bg-white dark:bg-[#1D2426] rounded-2xl shadow-xl p-8 w-[90%] max-w-md flex flex-col items-center gap-4"
          >
            <div
              class="w-16 h-16 rounded-full bg-[#ADF9C5] dark:bg-[#2AB857]/20 flex items-center justify-center text-4xl"
            >
              🚧
            </div>

            <h2 class="text-[20px] font-[700] text-[#374151] dark:text-white">
              {{ $t("underConstruction.title") }}
            </h2>
            <p
              class="text-[14px] text-[#9CA3AF] text-center dark:text-[#D1D5DB]"
            >
              {{ $t("underConstruction.description") }}
            </p>

            <button
              @click="showUnderConstructionModal = false"
              class="mt-2 px-6 py-2 bg-[#2AB857] hover:bg-[#22a04a] text-white text-[14px] font-[600] rounded-xl transition-colors duration-200"
            >
              {{ $t("underConstruction.close") }}
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
