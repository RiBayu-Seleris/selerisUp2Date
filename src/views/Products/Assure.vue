<script setup>
import { ref } from "vue";
import { useLocalizedList } from "@/utils/i18nList";

import HeroText from "@productComponents/HeroText.vue";
import PhoneHero from "@productComponents/PhoneHero.vue";
import AboutUs from "@productComponents/AboutUs.vue";
import AboutUsDescription from "@productComponents/AboutUsDescription.vue";
import DownloadStore from "@productComponents/DownloadStore.vue";
import ApplicationWorkText from "@productComponents/ApplicationWorkText.vue";
import ApplicationWorkSlider from "@productComponents/ApplicationWorkSlider.vue";
import TitleAndSubCard from "@productComponents/TitleAndSubCard.vue";
import ClientCardFrameProduct from "@productComponents/ClientCardFrameProduct.vue";
import FaqFrame from "@productComponents/FaqFrame.vue";
import DownloadFrame from "@productComponents/DownloadFrame.vue";
import BookDemoProduct from "@productComponents/BookDemoProduct.vue";
import playstore from "@/assets/images/playstore.png";
import { scrollToSection } from "@/utils/scrollToSection";

import TestimonialCommentFrame from "@productComponents/TestimonialCommentFrame.vue";
import CircleGradientLeft from "@productComponents/Svg/CircleGradientLeft.vue";
import CircleGradient from "@productComponents/Svg/CircleGradient.vue";
import CircleGradientRight from "@productComponents/Svg/CircleGradientRight.vue";

import CardWithIcon from "@productComponents/CardWithIcon.vue";
import EasyQuickText from "@productComponents/EasyQuickText.vue";

import imageAbout from "@/assets/Products/images/Assure/assure.png";
import FrameLineWorks from "@productComponents/Svg/AssureDescriptionWork.vue";
import assureframebook from "@/assets/Products/images/bg-book-demo-assure.png";

import DownloadImage from "@/assets/Products/images/Assure/download-assure.png";
import { assureHealthCheck } from "@/Data/Products/Assure/AssureHealthCheck";

// FAQ
import { assureFaq } from "@/Data/Products/Assure/AssureFaq.js";
import { assureWorkSteps } from "@/Data/Products/Assure/AssureWorkSteps.js";

import { clientLogos } from "@/Data/Products/Assure/AssureClients";
import { assureTestimonials } from "@/Data/Products/Assure/AssureTestimonials";

// gabungkan otomatis base path + nama file
const stepsWithPath = assureWorkSteps.map((step) => ({
  ...step,
  image: new URL(
    `/src/assets/Products/images/Assure/${step.image}`,
    import.meta.url,
  ).href,
}));

// Teks daftar diambil dari file locale (lihat src/utils/i18nList.js)
const localizedHealthCheck = useLocalizedList(
  "products.assure.healthCheck",
  assureHealthCheck,
  ["title", "description"],
);
const localizedFaq = useLocalizedList("products.assure.faq", assureFaq, [
  "question",
  "answer",
]);
const localizedTestimonials = useLocalizedList(
  "products.shared.testimonialsB2B",
  assureTestimonials,
  ["comment", "authorName", "authorPosition"],
);
const localizedSteps = useLocalizedList(
  "products.shared.workSteps",
  stepsWithPath,
  ["title", "description"],
);
</script>

<template>
  <div class="relative w-full min-h-screen overflow-hidden">
    <section class="relative w-full h-full rounded-[20px] z-20 p-4" id="hero">
      <div
        class="relative w-full h-auto pb-[160px] md:pb-[316px] rounded-[20px] z-20"
      >
        <HeroText
          class="relative"
          :title="$t('products.assure.hero.title')"
          :subtitle="$t('products.assure.hero.subtitle')"
          titlecolor="text-[#0B3A5A]"
          subtitlecolor="text-[#0E4BC7]"
          :description="$t('products.assure.hero.description')"
          descriptioncolor="text-[#6F6F6F]"
        >
          <div
            class="flex flex-wrap justify-center gap-3 px-10 sm:px-0 pt-2 md:pt-3"
          >
            <a
              href="/book-a-demo"
              target="_blank"
              rel="noopener noreferrer"
              class="assure-cta inline-flex items-center justify-center gap-2 h-11 md:h-12 px-6 rounded-full bg-[#0E4BC7] text-white text-[14px] md:text-[16px] font-medium"
            >
              {{ $t("products.assure.demoButton") }}
              <svg
                viewBox="0 0 20 20"
                fill="none"
                class="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>
            <a
              href="#howapplicationwork"
              class="assure-cta-ghost inline-flex items-center justify-center h-11 md:h-12 px-6 rounded-full border border-[#0E4BC7]/30 bg-white text-[#0E4BC7] text-[14px] md:text-[16px] font-medium"
              @click.prevent.stop="scrollToSection('howapplicationwork')"
            >
              {{ $t("products.assure.howButton") }}
            </a>
          </div>
        </HeroText>
      </div>

      <div
        class="relative w-full max-w-[1440px] mx-auto h-auto flex -mt-[120px] md:-mt-[250px]"
      >
        <CircleGradientLeft
          heightClass="h-[300px] md:h-[470px] xl:h-[470px]"
          positionClass="-top-[50px] md:-top-[90px] xl:-top-[100px] -left-[190px] md:-left-[230px] xl:-left-[90px]"
        />

        <CircleGradient
          heightClass="h-[200px] md:h-[400px] xl:h-[700px]"
          positionClass="-top-[20px] md:-top-[40px] xl:-top-[50px] left-1/2 transform -translate-x-1/2"
        />

        <CircleGradientRight
          heightClass="h-[300px] md:h-[470px] xl:h-[470px]"
          positionClass="-top-[50px] md:-top-[90px] xl:-top-[100px] -right-[190px] md:-right-[230px] xl:-right-[90px]"
        />
        <div class="w-full h-auto flex mt-[0px]">
          <div class="w-full h-auto flex justify-center items-center">
            <figure class="w-auto max-w-max h-auto flex xl:-ml-0">
              <img
                src="/assets/images/product-hero-image/assure.png"
                alt=""
                class="w-full h-[190px] md:h-[450px] lg:h-[600px] object-contain z-40"
              />
              <!-- class="w-full h-[190px] md:h-[300px] lg:h-[600px] object-contain drop-shadow-[-5px_8px_5px_rgba(0,0,0,0.15)] md:drop-shadow-[-10px_10px_10px_rgba(0,0,0,0.3)] lg:drop-shadow-[-20px_10px_10px_rgba(0,0,0,0.25)]" -->
            </figure>
          </div>
        </div>
      </div>

      <!-- <div class="w-full max-w-sm mx-auto h-auto mt-10 md:mt-20">
        <DownloadStore />
      </div> -->

      <div
        class="w-full max-w-sm mx-auto h-auto max-smallest:px-8 px-0 mt-8 md:mt-12"
      >
        <div class="w-full h-auto flex justify-center">
          <a
            href="https://play.google.com/store/search?q=blooxia&c=apps&hl=id"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full h-auto justify-start"
          >
            <figure class="w-full h-auto">
              <img
                :src="playstore"
                alt="Playstore"
                class="w-full h-[30px] md:h-[36px] lg:h-[40px] object-contain object-center"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </a>
        </div>
        <!-- <DownloadStore /> -->
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto"
      id="about"
    >
      <div
        class="relative w-full flex flex-col justify-center items-center z-20 mt-16 md:mt-20 lg:mt-40 px-8"
      >
        <AboutUs
          :title="$t('products.shared.aboutUs')"
          :subtitle="$t('products.assure.name')"
          subtitleColor="text-[#0E4BC7]"
        />
        <div class="w-full h-auto mt-10 md:mt-10 lg:mt-10">
          <AboutUsDescription
            :image="imageAbout"
            :title="$t('products.assure.about.title')"
            :description="$t('products.assure.about.description')"
          />
        </div>
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto mt-14 lg:mt-20 scroll-mt-[80px]"
      id="howapplicationwork"
    >
      <div
        class="relative w-full flex flex-col justify-center items-center z-20"
      >
        <ApplicationWorkText
          :productname="$t('products.assure.name')"
          textcolor="text-[#0E4BC7]"
        />
        <div class="relative w-full h-auto mt-10 md:mt-12 lg:mt-14">
          <ApplicationWorkSlider
            circleColor="bg-gradient-to-b from-[#2B7C3F] to-[#30C254]"
            textcolor="text-[#0E4BC7]"
            :steps="localizedSteps"
          >
            <FrameLineWorks />
          </ApplicationWorkSlider>
        </div>
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto px-8 mt-20"
      id="easyquick"
    >
      <div
        class="w-full h-auto flex flex-col px-8 pt-14 pb-20 bg-[#F3F4F6] rounded-[20px]"
      >
        <div class="w-full h-auto flex flex-col gap-y-2">
          <EasyQuickText
            :title="$t('products.assure.features.title')"
            :subtitle="$t('products.assure.features.subtitle')"
            subtitlecolor="text-[#0E4BC7]"
            sub:subtitle="$t('products.shared.company')"
          />
        </div>
        <div
          class="w-full h-auto flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-5 gap-y-8 md:gap-y-8 lg:gap-12 mt-10 lg:mt-16"
        >
          <div
            v-for="(data, index) in localizedHealthCheck"
            :key="index"
            class="w-full h-auto"
          >
            <CardWithIcon
              :icon="data.icon"
              :title="data.title"
              :description="data.description"
              :subtitleClass="data.subtitleClass"
            />
          </div>
        </div>
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto max-smallest:px-0 lg:px-8 mt-20"
      id="client"
    >
      <div class="w-full h-auto flex flex-col">
        <TitleAndSubCard
          :title="$t('products.shared.ourClient')"
          :subtitle="$t('products.shared.company')"
          subtitleColor="text-[#0E4BC7]"
        />
        <div class="mt-10 max-smallest:px-0 lg:px-12">
          <ClientCardFrameProduct :client-logos="clientLogos" />
        </div>
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto mt-20 md:mt-28 lg:mt-40"
      id="testimonial"
    >
      <div
        class="relative w-full flex flex-col justify-center items-center z-20 pt-20"
      >
        <div class="w-full h-auto px-8">
          <TitleAndSubCard
            :title="$t('products.shared.testimonial')"
            :subtitle="$t('products.shared.company')"
            subtitleColor="text-[#0E4BC7]"
          />
        </div>
        <TestimonialCommentFrame :Testimonials="localizedTestimonials" />
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto mt-20 lg:mt-20"
      id="faq"
    >
      <div class="relative w-full z-30">
        <div
          class="relative w-full flex flex-col justify-center items-center z-20 pt-20"
        >
          <div class="w-full h-auto px-8">
            <TitleAndSubCard
              :title="$t('products.shared.faq')"
              :subtitle="$t('products.shared.company')"
              subtitleColor="text-[#0E4BC7]"
            />
          </div>
        </div>
        <div class="w-full mx-auto mt-10 md:mt-10">
          <FaqFrame :Faq="localizedFaq" opencolortext="text-[#0E4BC7]" />
        </div>
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto md:px-12 mt-20 lg:mt-40"
      id="download"
    >
      <div class="w-full h-auto md:max-w-6xl mx-auto">
        <DownloadFrame
          :appname="$t('products.assure.name')"
          :description="$t('products.shared.downloadDescription')"
          :img="DownloadImage"
        />
      </div>
    </section>

    <section
      data-aos="fade-up"
      class="relative w-full h-auto max-w-[1440px] mx-auto mt-20 lg:mt-40 px-8"
      id="bookdemo"
    >
      <BookDemoProduct
        :title="$t('products.assure.bookDemo')"
        :text="$t('products.assure.bookDemoText')"
        :button-label="$t('products.assure.demoButton')"
        :framebookdemo="assureframebook"
        colorarrow="text-[#0E4BC7]"
        bgProduct="bg-[#0E4BC7]"
      />
    </section>
  </div>
</template>

<style scoped>
.assure-cta {
  box-shadow: 0 12px 26px -12px rgba(14, 75, 199, 0.65);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.assure-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 30px -12px rgba(14, 75, 199, 0.8);
}

.assure-cta-ghost {
  transition:
    border-color 0.3s ease,
    background-color 0.3s ease;
}

.assure-cta-ghost:hover {
  border-color: rgba(14, 75, 199, 0.6);
  background-color: #f3f7ff;
}

.assure-cta:focus-visible,
.assure-cta-ghost:focus-visible {
  outline: 2px solid #0e4bc7;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .assure-cta,
  .assure-cta-ghost {
    transition: none;
  }

  .assure-cta:hover {
    transform: none;
  }
}
</style>
