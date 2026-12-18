<script setup>
defineProps({
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
});
</script>

<template>
  <div
    class="w-full h-auto bg-[#FFFFFF] border-[2px] rounded-[22px] px-6 sm:px-8 lg:px-10 xl:px-12 py-4 lg:py-8 xl:py-10"
  >
    <div class="w-full h-auto flex flex-row gap-x-4 lg:gap-x-5">
      <div class="w-auto h-auto shrink-0 pt-0.5 sm:pt-1">
        <img
          src="@/assets/Products/icons/shield.png"
          alt=""
          class="w-10 sm:w-12 lg:w-14 xl:w-16 h-auto object-cover object-center p-1.5 lg:p-3 rounded-full bg-[#1485CB]"
        />
      </div>
      <div class="w-full min-w-0 h-auto flex flex-col gap-y-2 lg:gap-y-4">
        <p
          class="text-[#195279] font-[600] text-[13px] sm:text-[14px] lg:text-[18px] xl:text-[20px] leading-snug"
        >
          {{ title }}
        </p>
        <p
          class="text-[#626262] font-[400] text-[12px] lg:text-[15px] xl:text-[16px] leading-relaxed"
        >
          {{ subtitle }}
        </p>
      </div>
    </div>
  </div>
</template>
