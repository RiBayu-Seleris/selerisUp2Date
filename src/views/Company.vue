<script setup>
import Hero from "@/components/About/Hero.vue";
import DescAbout from "@/components/About/DescAbout.vue";
import VisiMisi from "@/components/About/VisiMisi.vue";
import Description from "@/components/Description.vue";
import StepDescription from "@/components/About/StepDescription.vue";
import Certificate from "@/components/Certificate.vue";
import Deliver from "@/components/About/Deliver.vue";
import Visionary from "@/components/About/Visionary.vue";
import HeroDots from "@/components/Home/HeroDots.vue";

import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ref, onMounted, onUnmounted, watch } from "vue"; // ← Tambahkan ini!
// import { useScrollStore } from "@/stores/scroll";
import { useSidebarStore } from "@/stores/sidebar";

const bagianAtasGelap = ref(null);
</script>

<template>
  <section
    class="dark:hidden flex flex-col relative w-full h-auto md:px-8 lg:px-16 xl:px-20"
  >
    <Hero />
  </section>

  <section
    data-aos="fade-up"
    class="dark:hidden flex flex-col relative w-full h-auto px-8 mt-20 lg:mt-28"
  >
    <DescAbout />
  </section>

  <div
    ref="bagianAtasGelap"
    class="relative hidden dark:flex dark:flex-col dark:w-full dark:h-auto"
  >
    <HeroDots
      :section="bagianAtasGelap"
      :live="true"
      :lamps="2"
      :lamp-scale="1.35"
    />

    <section
      data-aos="fade-up"
      class="flex flex-col relative w-full h-auto md:px-20"
    >
      <Hero />
    </section>

    <section
      data-aos="fade-up"
      class="flex flex-col relative w-full h-auto px-8 mt-20 lg:mt-28"
    >
      <DescAbout />
    </section>
  </div>

  <section
    data-aos="fade-up"
    class="relative w-full h-auto px-0 mt-32 md:mt-40 lg:mt-36 xl:mt-56"
  >
    <Visionary />
  </section>

  <section
    data-aos="fade-up"
    class="relative w-full h-auto px-8 mt-20 lg:mt-28 xl:mt-40"
  >
    <VisiMisi />
  </section>

  <section
    data-aos="fade-up"
    class="flex flex-col relative w-full h-auto px-8 mt-40 lg:mt-28 xl:mt-0"
  >
    <Description />
  </section>

  <section
    data-aos="fade-up"
    class="flex flex-col relative w-full md:mt-10 lg:mt-10 xl:mt-0 pt-4 pb-8 lg:pt-0 lg:pb-0"
  >
    <Certificate />
  </section>

  <section
    data-aos="fade-up"
    class="flex relative w-full h-auto pb-8 lg:pb-0 px-8 md:px-8 lg:px-14 xl:px-20 mt-10 sm:mt-14 xl:mt-40 mb-20 md:mb-4 lg:mb-20 xl:mb-20"
  >
    <StepDescription />
  </section>

  <section data-aos="fade-up" class="flex flex-col relative w-full h-auto px-8">
    <Deliver />
  </section>
</template>
