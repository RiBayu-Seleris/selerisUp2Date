<script setup>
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
          :is="product.url ? Navlink : 'span'"
          v-for="product in column"
          :key="product.name"
          v-bind="product.url ? { href: product.url, target } : {}"
          class="pt-3.5 xl:pt-4"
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
  </div>
</template>
