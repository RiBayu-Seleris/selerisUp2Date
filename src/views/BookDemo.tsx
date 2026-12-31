import { useState } from 'react'
import RouterLink from '@/components/RouterLink'
import DemoRequestCard from './BookDemo/DemoRequestCard'
import ProductLink from './BookDemo/ProductLink'
import { useRotatingFaq } from './BookDemo/useRotatingFaq'
import RobotImage from '@/assets/images/robot-ai5-full.png'
import { productBannerLists } from '@/Data/ListProduct'
import { faqList } from '@/Data/FaqList'
import { useLocalizedList } from '@/utils/i18nList'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperClass } from 'swiper'
import { Navigation, Autoplay } from 'swiper/modules'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './BookDemo.module.css'
import { useI18n } from '@/i18n'

const SWIPER_MODULES = [Navigation, Autoplay]
const SWIPER_AUTOPLAY = { delay: 3000, disableOnInteraction: false }

export default function BookDemo() {
  const { t } = useI18n()
  const [activeIndex, setActiveIndex] = useState(0)
  const daftarFaq = useLocalizedList('misc.faqItems', faqList, ['question'])
  const { currentIndex, show } = useRotatingFaq(daftarFaq.length)

  const onSlideChange = (swiper: SwiperClass) => {
    setActiveIndex(swiper.realIndex)
  }

  return (
    <div className="px-8 pt-40 lg:grid lg:grid-cols-2 w-full h-auto gap-x-5">
      <DemoRequestCard />
      <div className="flex flex-col w-full h-full rounded-xl justify-between lg:justify-between xl:justify-between gap-y-5 md:gap-y-8 lg:gap-y-10 xl:gap-y-5 mt-5 md:mt-10 lg:mt-0">
        <div className="w-full h-auto lg:h-auto flex flex-col bg-frameBookDemo dark:bg-darkFrameBookDemo bg-no-repeat bg-cover lg:bg-cover border-b-[2px] border-[#EBEBEB] dark:border-none rounded-b-[20px] pb-6">
          <div className="mt-8 sm:mt-12 md:mt-14 lg:mt-14 xl:mt-14 px-6 sm:px-8">
            <div className="w-full z-20">
              <p className="text-[16px] sm:text-[18px] md:text-[26px] lg:text-[22px] xl:text-[24px] text-[#1AB24F] font-[500]">
                {t('misc.ai_innovation')}
              </p>
            </div>
            <div className="w-full mt-1 sm:mt-3 lg:mt-2 xl:mt-3 z-20">
              <p className="text-[#195279] text-[22px] sm:text-[28px] md:text-[30px] lg:text-[26px] xl:text-[38px] font-[500] leading-[26px] sm:leading-[34px] md:leading-[38px] lg:leading-[34px] xl:leading-[46px] tracking-[1px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                {t('home.hero.titleLine1')} <br /> {t('home.hero.titleLine2')}
              </p>
            </div>
            <div className="w-full h-auto flex justify-end mt-2 lg:mt-3 xl:mt-3 pr-10 sm:pr-16">
              <img
                src={RobotImage}
                alt="Robot"
                className="h-[85px] sm:h-[160px] md:h-[200px] lg:h-[150px] xl:h-[230px] max-w-[400px] object-contain object-top"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row h-auto gap-x-0 sm:gap-x-7 gap-y-5 lg:gap-y-0">
          <div className="w-full h-auto bg-[#D9D9D9] dark:bg-gradient-to-r dark:from-[#17181A] dark:from-45% dark:to-[#565656]/95 p-[1px] rounded-xl">
            <div className="w-full h-full flex flex-col bg-[#F9FAFB] dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25 px-6 py-4 rounded-xl gap-y-2.5 lg:gap-y-0 justify-between">
              <div className="w-full h-auto">
                <span className="text-[18px] text-[#1AB24F]">{t('about.hero.eyebrow')}</span>
              </div>
              <div className="w-full h-auto">
                <span className="text-[#195279] text-[18px] md:text-[22px] lg:text-[18px] xl:text-[24px] leading-tight font-[500] tracking-normal dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                  Seleris Meditekno <br /> Internasional
                </span>
              </div>
              <div className="w-full h-auto leading-tight line-clamp-3 xl:line-clamp-4 text-[#89A6BA] dark:text-[#565656]">
                <span className="text-[12px] md:text-[14px] lg:text-[12px] text-justify">{t('about.desc1')}</span>
              </div>
              <RouterLink
                to="/about/company"
                className="w-auto h-auto cursor-pointer flex flex-row items-center justify-start"
              >
                <div>
                  <p className="text-[14px] lg:text-[16px] font-[400] text-[#2AB857]">{t('misc.read_more')}</p>
                </div>
                <div className="ml-1 text-[#2AB857] dark:text-[#2AB857]">
                  <svg
                    className="w-4 h-4 sm:w-4 sm:h-4 lg:w-6 lg:h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.43 18.07L20.5 12L14.43 5.92999"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3.50002 12L20.33 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </RouterLink>
            </div>
          </div>
          <div className="w-full h-auto bg-[#D9D9D9] dark:bg-gradient-to-r dark:from-[#17181A] dark:from-45% dark:to-[#565656]/95 p-[1px] rounded-xl">
            <div className="w-full h-full flex flex-col bg-[#F9FAFB] dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25 rounded-xl">
              <div className="w-full h-auto flex flex-col px-0 py-4 gap-y-5 lg:gap-y-5">
                <Swiper
                  modules={SWIPER_MODULES}
                  navigation={false}
                  pagination={false}
                  autoplay={SWIPER_AUTOPLAY}
                  loop
                  onSlideChange={onSlideChange}
                  className="w-auto"
                >
                  {productBannerLists.map((data, index) => (
                    <SwiperSlide key={index} className="!w-full flex-shrink-0 px-4">
                      <img
                        src={`/assets/images/product-hero-image/${data.banner}`}
                        alt="Banner"
                        className="w-full h-[150px] sm:h-[130px] md:h-[120px] lg:h-[100px] xl:h-[125px] object-contain object-bottom"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="flex flex-col gap-y-1.5 lg:gap-y-2 xl:gap-y-1 px-6 lg:px-4 justify-between">
                  <div className="w-full h-auto">
                    <span className="text-[#6F6F6F] font-[400] text-[14px]">{t('misc.howApplicationWork')}</span>
                  </div>
                  <div className="w-full h-full">
                    <Transition name="fade" mode="out-in" classes={styles}>
                      <span
                        key={productBannerLists[activeIndex].product_name}
                        className="text-[18px] lg:text-[16px] xl:text-[22px] font-[600] text-[#323232] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]"
                      >
                        {productBannerLists[activeIndex].product_name}
                      </span>
                    </Transition>
                  </div>
                  <ProductLink
                    url={productBannerLists[activeIndex].url}
                    className={classNames(
                      'w-full h-auto cursor-pointer flex flex-row items-center justify-start',
                      productBannerLists[activeIndex].color,
                    )}
                  >
                    <div>
                      <p
                        key={productBannerLists[activeIndex].id}
                        className={classNames(
                          'text-[14px] lg:text-[16px] font-[400]',
                          productBannerLists[activeIndex].color,
                        )}
                      >
                        {t('misc.view_product')}
                      </p>
                    </div>
                    <div className="ml-1">
                      <svg
                        className="w-5 h-5 sm:w-4 sm:h-4 lg:w-6 lg:h-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M14.43 18.07L20.5 12L14.43 5.92999"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeMiterlimit="10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3.50002 12L20.33 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeMiterlimit="10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </ProductLink>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-auto bg-[#D9D9D9] dark:bg-gradient-to-r dark:from-[#17181A] dark:from-45% dark:to-[#565656]/95 p-[1px] rounded-xl">
          <div className="w-full h-full flex flex-col bg-[#F9FAFB] dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25 px-6 py-4 gap-y-2 rounded-xl">
            <div className="w-full h-auto">
              <span className="text-[#B8B8B8] dark:text-[#2AB857]">{t('misc.frequently_asked_questions')}</span>
            </div>
            <div className="w-full h-[50px] lg:h-[30px] xl:h-[35px] flex items-center">
              <Transition name="fade" mode="out-in" classes={styles}>
                {show ? (
                  <span
                    key={currentIndex}
                    className="text-[16px] lg:text-[16px] xl:text-[22px] font-[500] text-[#195279] text-justify dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]"
                  >
                    {daftarFaq[currentIndex].question}
                  </span>
                ) : null}
              </Transition>
            </div>
            <div className="w-full h-auto cursor-pointer flex flex-row items-center justify-end">
              <RouterLink to="/about/frequently-ask-question">
                <p className="text-[14px] lg:text-[16px] font-[400] text-[#2AB857]">{t('misc.read_more')}</p>
              </RouterLink>
              <div className="ml-1 text-[#2AB857] dark:text-[#2AB857]">
                <svg
                  className="w-3 h-3 lg:w-6 lg:h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14.43 18.07L20.5 12L14.43 5.92999"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3.50002 12L20.33 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
