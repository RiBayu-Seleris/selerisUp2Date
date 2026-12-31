import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { emptyItems, useLocalizedList } from '@/utils/i18nList'
import ClientCardFrameProduct from '@productComponents/ClientCardFrameProduct'
import { clientLogos } from '@/Data/Products/SelerisCredit/SCClients'
import ChecklistIcon from '@/components/icons/Checklist'
import KartuUntukSiapa from '@/components/Products/SelerisCredit/KartuUntukSiapa'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { useVideoOnView } from '@/composables/useVideoOnView'
import { useCarousel } from '@/utils/carousel'
import { scrollToSection } from '@/utils/scrollToSection'
import RouterLink from '@/components/RouterLink'
import Transition from '@/components/motion/Transition'
import blueWave2Image from '@/assets/Products/images/Credit/blue-wave2.png'
import orangeWave2Image from '@/assets/Products/images/Credit/orange-wave2.png'
import phone1Image from '@/assets/Products/images/Credit/phone1.png'
import phone2Image from '@/assets/Products/images/Credit/phone2.png'
import healthScoreVideo from '@/assets/Products/images/Credit/health-score.webm'
import transformasiVideo from '@/assets/Products/images/Credit/transformasi.webm'
import keunggulanUtamaVideo from '@/assets/Products/images/Credit/keunggulan-utama.webm'
import image1Image from '@/assets/Products/images/Credit/image1.webp'
import icons1Image from '@/assets/Products/images/Credit/icons1.png'
import kenapaSelerisVideo from '@/assets/Products/images/Credit/kenapa-seleris.webm'
import { useI18n } from '@/i18n'

const RESTING_TRANSFORM = 'perspective(1200px) rotateX(0deg) rotateY(0deg)'
const TILT_DEGREES = 10

const whosContent = emptyItems(2)
const SelerisDo = [
  { icon: new URL('@/assets/Products/icons/vital-sign.webp', import.meta.url).href },
  { icon: new URL('@/assets/Products/icons/bio-marker.png', import.meta.url).href },
  { icon: new URL('@/assets/Products/icons/prediksi-risiko.png', import.meta.url).href },
]
const slider1 = emptyItems(3)
const slider2 = emptyItems(3)

export default function Credit() {
  const { t } = useI18n()
  const kartu = useCarousel()
  const creditVideo = useRef<HTMLVideoElement>(null)
  const creditBlock = useRef<HTMLDivElement>(null)
  const transformVideo = useRef<HTMLVideoElement>(null)
  const transformBlock = useRef<HTMLDivElement>(null)
  const keunggulanVideo = useRef<HTMLVideoElement>(null)
  const keunggulanBlock = useRef<HTMLDivElement>(null)
  const selerisVideo = useRef<HTMLVideoElement>(null)
  const selerisBlock = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const [transformStyle, setTransformStyle] = useState(RESTING_TRANSFORM)

  const localizedWhos = useLocalizedList('creditPage.forWho.items', whosContent, ['title', 'subtitle'])
  const localizedSelerisDo = useLocalizedList('creditPage.whatWeDo.items', SelerisDo, ['title', 'description'])
  const localizedSlider1 = useLocalizedList('creditPage.advantages.items', slider1, ['title', 'description'])
  const localizedSlider2 = useLocalizedList('creditPage.advantages.decisions', slider2, ['title'])

  useVideoOnView(creditVideo, creditBlock)
  useVideoOnView(transformVideo, transformBlock)
  useVideoOnView(keunggulanVideo, keunggulanBlock)
  useVideoOnView(selerisVideo, selerisBlock)

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!card.current) return
    const rect = card.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const rotateX = (y / rect.height - 0.5) * -TILT_DEGREES
    const rotateY = (x / rect.width - 0.5) * TILT_DEGREES
    setTransformStyle(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`,
    )
  }

  const resetTransform = () => setTransformStyle(RESTING_TRANSFORM)

  return (
    <div className="relative w-full overflow-hidden">
      <section className="relative w-full h-full rounded-[20px] z-20 mx-auto max-w-[1440px]" id="hero">
        <figure className="absolute w-auto h-auto top-[15%] md:top-[29%] lg:top-[20%] xl:top-[150px] -right-[60%] md:-right-[30%] lg:-right-[37%] xl:-right-[23%]">
          <img src={blueWave2Image} alt="" className="h-auto w-[650px] md:w-[600px] lg:w-full object-cover" />
        </figure>
        <figure className="absolute w-auto h-auto bottom-[44%] md:bottom-[0%] lg:-bottom-0 xl:bottom-0 -right-[15%] md:-right-[10%] lg:-right-[35%] xl:-right-[200px]">
          <img src={orangeWave2Image} alt="" className="h-auto w-full md:w-[600px] lg:w-full object-cover" />
        </figure>
        <div className="relative w-full h-auto rounded-[20px] z-20 max-w-[1440px] mx-auto">
          <div className="relative w-full h-full flex flex-col md:flex-row gap-x-0 pt-32 px-0 lg:px-16 xl:px-20 lg:pt-40 gap-y-10">
            <div className="relative flex w-full h-auto md:hidden flex-row gap-x-5 items-end justify-center md:items-end md:justify-end">
              <figure className="w-auto h-auto">
                <img src={phone1Image} alt="" className="w-full h-[240px] object-contain" />
              </figure>
              <figure className="w-auto h-auto">
                <img src={phone2Image} alt="" className="w-full h-[300px] object-contain" />
              </figure>
            </div>
            <div className="relative flex flex-col w-full h-auto gap-y-7 lg:gap-y-14 justify-end pb-12 lg:pb-0 lg:justify-center">
              <div className="w-full h-auto flex flex-col gap-y-5 justify-start items-center md:justify-normal md:items-start">
                <div className="w-full h-auto flex flex-col gap-y-0 justify-center items-center md:justify-normal md:items-start pl-0 md:pl-12 lg:pl-0">
                  <p className="font-[500] text-[28px] md:text-[28px] lg:text-[38px] xl:text-[50px]">
                    <span className="text-[#195279]">{t('creditPage.hero.title1')}</span>
                    <span className="text-[#FDB403]">{t('creditPage.hero.title2')}</span>
                  </p>
                  <p className="text-[#1889D1] font-[600] text-[22px] md:text-[22px] lg:text-[32px] xl:text-[40px]">
                    {t('creditPage.hero.title3')}
                  </p>
                </div>
                <p className="text-[#6F6F6F] text-[14px] md:text-[16px] lg:text-[18px] xl:text-[22px] px-12 md:px-0 md:pl-12 lg:pl-0 w-full lg:w-[80%] text-center md:text-start">
                  {t('creditPage.hero.descBefore')}{' '}
                  <span className="font-[600]">{t('creditPage.hero.descHighlight')}</span>{' '}
                  {t('creditPage.hero.descAfter')}
                </p>
              </div>
              <div className="w-full h-auto flex flex-row gap-x-5 justify-center md:justify-start pl-0 md:pl-12 lg:pl-0">
                <RouterLink
                  to="/book-a-demo"
                  className="w-auto h-auto px-6 py-2 bg-[#195279] border-[1.5px] border-[#195279] rounded-[40px]"
                >
                  <p className="text-[#FFFFFF] text-[14px] md:text-[12px] lg:text-[16px]">
                    {t('creditPage.hero.bookDemo')}
                  </p>
                </RouterLink>
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    scrollToSection('technology')
                  }}
                  className="w-auto h-auto px-6 py-2 bg-white border-[1.5px] border-[#195279] rounded-[40px]"
                >
                  <p className="text-[#195279] text-[14px] md:text-[12px] lg:text-[16px]">
                    {t('creditPage.hero.howItWorks')}
                  </p>
                </button>
              </div>
            </div>
            <div className="hidden w-full h-auto relative md:flex flex-row gap-x-5 items-center justify-end md:items-end lg:justify-end pr-12 lg:pr-0">
              <figure className="w-auto h-auto">
                <img
                  src={phone1Image}
                  alt=""
                  className="w-full h-[180px] md:h-[240px] lg:h-[360px] xl:h-[400px] object-contain"
                />
              </figure>
              <figure className="w-auto h-auto">
                <img
                  src={phone2Image}
                  alt=""
                  className="w-full h-[180px] md:h-[300px] lg:h-[450px] xl:h-[500px] object-contain"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="relative w-full h-auto max-w-[1440px] mx-auto px-0 lg:px-16 xl:px-24 sm:mt-16 flex flex-col gap-y-0"
        id="client"
      >
        <div className="w-full h-auto flex justify-center items-center">
          <p className="text-[#626262] font-[500] md:text-[28px] lg:text-[32px] leading-relaxed lg:leading-relaxed">
            {t('creditPage.clients')}
          </p>
        </div>
        <div className="w-full h-auto">
          <ClientCardFrameProduct clientLogos={clientLogos} />
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="max-w-[1440px] mx-auto relative w-full h-full rounded-[20px] z-20 mt-10"
        id="about"
      >
        <div
          ref={creditBlock}
          className="relative w-full h-auto sm:h-[380px] lg:h-[480px] flex flex-col sm:flex-row px-8 sm:px-12 lg:px-16 xl:px-28 gap-y-3 sm:gap-y-0 gap-x-5 lg:gap-x-0"
        >
          <div className="relative flex w-full h-full justify-center">
            <figure className="w-auto h-auto flex justify-center items-center xm:pt-10">
              <video ref={creditVideo} muted playsInline preload="auto" loop className="w-full h-full object-cover">
                <source src={healthScoreVideo} type="video/webm" />
              </video>
            </figure>
          </div>
          <div
            ref={card}
            style={{ transform: transformStyle }}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTransform}
            className="w-full h-auto bg-[#FFFFFF] rounded-[20px] sm:rounded-[38px] py-5 md:py-10 lg:py-0 transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:rotate-x-[6deg] hover:-rotate-y-[6deg] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] [perspective:1200px]"
          >
            <div className="flex flex-col gap-y-3 md:gap-y-5 lg:gap-y-10 items-center justify-center w-full h-full px-8 sm:px-10">
              <div className="w-full h-auto">
                <p className="text-[#195279] font-[600] text-[24px] md:text-[26px] lg:text-[40px]">
                  {t('creditPage.intro.title1')} <span className="text-[#1485CB]">Seleris</span>
                  <span className="text-[#FDB403]">Credit?</span>
                </p>
              </div>
              <div className="w-full h-auto">
                <p className="text-[#626262] font-[400] text-[14px] md:text-[14px] lg:text-[20px] leading-relaxed lg:leading-relaxed">
                  <span className="font-[600]">{t('creditPage.intro.highlight')}</span> {t('creditPage.intro.rest')}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={transformBlock}
          className="relative w-full h-auto flex flex-col-reverse gap-y-3 sm:flex-row lg:pr-28 lg:pl-24 mt-20 sm:mt-36 px-10 lg:px-16"
        >
          <div className="relative flex w-full h-full justify-center">
            <div className="flex flex-col gap-y-2 md:gap-y-5 lg:gap-y-8 items-start justify-start w-full h-full lg:px-10 pt-5 lg:pt-10">
              <div className="w-full h-auto">
                <p className="text-[#195279] font-[600] text-[24px] md:text-[24px] lg:text-[40px] text-center sm:text-start">
                  {t('creditPage.about.title1')} <br className="hidden sm:block" /> {t('creditPage.about.title2')}
                </p>
              </div>
              <div className="w-full h-auto sm:pr-8 lg:pr-0">
                <p className="text-[#626262] font-[400] text-[14px] md:text-[12px] lg:text-[18px] leading-loose text-center sm:text-start">
                  {t('creditPage.about.descBefore')}{' '}
                  <span className="font-[600]">{t('creditPage.about.descHighlight')}</span>{' '}
                  {t('creditPage.about.descAfter')}
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col justify-center w-full h-auto rounded-[38px]">
            <figure className="flex items-center justify-center w-full h-full">
              <video ref={transformVideo} muted playsInline preload="auto" loop className="w-full h-full object-cover">
                <source src={transformasiVideo} type="video/webm" />
              </video>
            </figure>
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        id="technology"
        className="max-w-[1440px] mx-auto relative flex flex-col w-full h-auto bg-[#FFFFFF] z-20 py-10 sm:py-20 mt-10 gap-y-5 sm:gap-y-10 lg:gap-y-14"
      >
        <div className="w-full h-auto flex flex-col gap-y-4 px-8">
          <div className="w-full h-auto flex justify-center items-center">
            <p className="font-[600] text-[18px] sm:text-[28px] lg:text-[40px] text-center text-[#195279]">
              {t('creditPage.whatWeDo.title')}
            </p>
          </div>
          <div className="w-full h-auto flex justify-center items-center">
            <p className="font-[400] text-[12px] sm:text-[20px] xl:text-[20px] text-center text-[#626262]">
              {t('creditPage.whatWeDo.subtitle1')} <br className="hidden sm:block" />{' '}
              {t('creditPage.whatWeDo.subtitle2')}
            </p>
          </div>
        </div>
        <div className="hidden w-full h-auto lg:flex flex-row sm:gap-x-5 lg:gap-x-10 px-12 lg:px-20">
          {localizedSelerisDo.map((data, index) => (
            <div
              key={index}
              className="w-full h-auto flex flex-col bg-[#FFFFFF] border-[1px] border-[#E3E3E3] rounded-[20px] px-8 pb-8 gap-y-10 transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#1889D1] hover:-translate-y-2 hover:rotate-x-[6deg] hover:-rotate-y-[6deg] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] [perspective:1200px]"
            >
              <div className="w-full h-auto flex items-center justify-center">
                <img src={data.icon} alt="" className="w-[80%] h-auto object-contain object-center items-center" />
              </div>
              <div className="w-full h-auto flex flex-col justify-center items-center gap-y-3">
                <div className="w-full h-auto">
                  <p className="font-[600] text-[24px] text-[#2C3131] text-center">{data.title}</p>
                </div>
                <div className="w-full h-auto">
                  <p className="font-[400] text-[14px] text-[#626262] text-center">{data.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="relative lg:hidden w-full">
          <Transition
            enterActiveClass="duration-300 ease-out"
            enterFromClass="opacity-0 scale-75 -translate-x-3"
            leaveActiveClass="duration-200 ease-in"
            leaveToClass="opacity-0 scale-75 -translate-x-3"
          >
            {kartu.bisaKeKiri ? (
              <button
                onClick={() => {
                  kartu.geser('left')
                }}
                aria-label="Scroll left"
                className="flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            ) : null}
          </Transition>
          <Transition
            enterActiveClass="duration-300 ease-out"
            enterFromClass="opacity-0 scale-75 translate-x-3"
            leaveActiveClass="duration-200 ease-in"
            leaveToClass="opacity-0 scale-75 translate-x-3"
          >
            {kartu.bisaKeKanan ? (
              <button
                onClick={() => {
                  kartu.geser('right')
                }}
                aria-label="Scroll right"
                className="flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            ) : null}
          </Transition>
          <div
            ref={kartu.pasangEl}
            className="relative flex flex-row w-full max-h-screen gap-x-5 md:gap-x-10 py-5 overflow-x-auto snap-x snap-mandatory sm:pl-10 px-8 sm:pr-10 md:pl-12 md:pr-12 hide-scrollbar"
          >
            {localizedSelerisDo.map((data, index) => (
              <div
                key={index}
                className="flex flex-col lg:hidden snap-center shrink-0 w-full sm:w-[60%] md:w-[60%] h-auto rounded-xl px-5 py-2 sm:py-2 shadow-lg border-[1px] gap-y-5"
              >
                <div className="flex flex-row">
                  <div className="flex w-[40%] h-auto">
                    <img src={data.icon} alt="BenefitRobot" className="w-full h-full object-center object-contain" />
                  </div>
                  <div className="flex w-full h-auto pl-5 pt-9 items-center">
                    <p className="text-[20px] text-[#2C3131] font-[600]">{data.title}</p>
                  </div>
                </div>
                <div className="flex flex-col w-full h-full pb-5">
                  <div className="flex w-full h-full items-start justify-start">
                    <p className="text-[12px] sm:text-[14px] text-[#626262] font-[400]">{data.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-auto px-8 sm:px-12 lg:px-44">
          <p className="text-center text-[#626262] font-[400] text-[14px] sm:text-[16px] lg:text-[18px] leading-relaxed">
            {t('creditPage.whatWeDo.footnote')}
          </p>
        </div>
      </section>
      <section data-aos="fade-up" className="max-w-[1440px] mx-auto relative w-full h-full rounded-[20px] z-20 mt-32">
        <div
          ref={keunggulanBlock}
          className="relative w-full h-auto sm:min-h-[480px] lg:min-h-[550px] flex flex-col-reverse sm:flex-row"
        >
          <div className="relative flex w-full sm:w-[55%] lg:w-1/2 h-auto shrink-0 bg-white">
            <div className="flex flex-col justify-center gap-y-8 lg:gap-y-10 w-full h-auto py-10 lg:py-12">
              <h2 className="text-[#195279] font-[600] text-[26px] sm:text-[24px] lg:text-[38px] px-8 sm:px-12 lg:px-20">
                {t('creditPage.advantages.title1')} <br className="hidden sm:block" />
                <span className="text-[#1485CB]">Seleris</span>
                <span className="text-[#FDB403]">Credit</span>
              </h2>
              <div className="relative w-full max-w-full overflow-hidden h-auto">
                <Swiper
                  className="w-full h-full cursor-grab active:cursor-grabbing"
                  modules={[Navigation, Autoplay]}
                  navigation={false}
                  pagination={false}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  loop
                >
                  <SwiperSlide className="w-full h-auto px-8 sm:px-12 lg:px-20">
                    <div className="w-full h-auto flex flex-col gap-y-8">
                      {localizedSlider1.map((data_slider1, index) => (
                        <div key={index} className="w-full h-auto flex flex-col gap-y-1">
                          <div className="w-full h-auto flex flex-col">
                            <p className="text-[#2C3131] font-[600] text-[16px] lg:text-[20px]">{data_slider1.title}</p>
                          </div>
                          <div className="w-full h-auto flex flex-col pr-0 xl:pr-16">
                            <p className="text-[#626262] font-[400] text-[14px] lg:text-[16px]">
                              {data_slider1.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SwiperSlide>
                  <SwiperSlide className="w-full h-auto px-8 sm:px-12 lg:px-20">
                    <div className="w-full h-auto flex flex-col gap-y-8">
                      <div className="w-full h-auto flex flex-col gap-y-2">
                        <div className="w-full h-auto">
                          <p className="text-[#2C3131] font-[600] text-[18px] lg:text-[24px]">
                            {t('creditPage.advantages.decisionTitle')}
                          </p>
                        </div>
                        <div className="w-full h-auto">
                          <p className="text-[#626262] font-[400] text-[14px] lg:text-[18px]">
                            {t('creditPage.advantages.decisionSubtitle1')} <br className="hidden lg:block" />{' '}
                            {t('creditPage.advantages.decisionSubtitle2')}
                          </p>
                        </div>
                      </div>
                      <div className="w-full h-auto flex flex-col gap-y-8">
                        {localizedSlider2.map((data_slider2, index) => (
                          <div key={index} className="w-full h-auto flex flex-row gap-x-4 lg:gap-x-10">
                            <div className="w-[5%] h-auto">
                              <div className="w-6 h-6 lg:w-8 lg:h-8 xl:w-8 xl:h-8 bg-[#1889D1] text-[#FAFAFA] rounded-[8px]">
                                <ChecklistIcon />
                              </div>
                            </div>
                            <div className="w-full h-auto flex items-center">
                              <p className="text-[#1889D1] font-[600] text-[16px] lg:text-[18px]">
                                {data_slider2.title}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col justify-center w-full h-auto">
            <figure className="flex items-center justify-center w-full h-full">
              <video ref={keunggulanVideo} muted playsInline preload="auto" loop className="w-full h-full object-cover">
                <source src={keunggulanUtamaVideo} type="video/webm" />
              </video>
            </figure>
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="max-w-[1440px] mx-auto relative w-full h-auto z-20 mt-32 bg-white py-14 lg:py-20 px-8 sm:px-12 lg:px-20"
      >
        <div className="w-full h-auto flex flex-col sm:flex-row gap-x-10">
          <div className="w-full sm:w-[60%] h-auto flex">
            <img
              src={image1Image}
              alt=""
              className="w-full h-full object-fill sm:object-cover object-center rounded-none sm:rounded-[37px]"
            />
          </div>
          <div className="w-full h-auto flex flex-col gap-y-8 lg:gap-y-10">
            <div className="w-full h-auto flex flex-col gap-y-8 lg:gap-y-10">
              <div className="w-full h-auto flex flex-row gap-x-5 pt-8">
                <div className="w-[30%] h-auto flex items-end">
                  <img src={icons1Image} alt="" className="w-full h-full object-contain object-center" />
                </div>
                <div className="w-full h-auto flex items-end">
                  <p className="text-[#195279] font-[600] text-[24px] lg:text-[40px]">
                    {t('creditPage.forWho.title1')} <br />
                    <span className="text-[#1485CB]">{t('creditPage.forWho.title2')}</span>
                    <span className="text-[#FDB403]">{t('creditPage.forWho.title3')}</span>
                  </p>
                </div>
              </div>
              <div className="w-full h-auto">
                <p className="text-[#626262] font-[400] text-[14px] sm:text-[16px] lg:text-[18px]">
                  {t('creditPage.forWho.desc1')} <br className="hidden sm:block" /> {t('creditPage.forWho.desc2')}
                </p>
              </div>
              <div className="relative grid w-full h-auto">
                {localizedWhos.map((item, index) => (
                  <KartuUntukSiapa
                    key={`ukur-${index}`}
                    title={item.title}
                    subtitle={item.subtitle}
                    aria-hidden="true"
                    className="invisible [grid-area:1/1]"
                  />
                ))}
                <Swiper
                  modules={[Navigation, Autoplay, Pagination]}
                  direction={'vertical'}
                  navigation={false}
                  pagination={false}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  loop
                  className="!absolute inset-0 w-full h-full rounded-[22px] overflow-hidden cursor-pointer"
                >
                  {localizedWhos.map((item, index) => (
                    <SwiperSlide key={index} className="!flex items-center justify-center">
                      <KartuUntukSiapa title={item.title} subtitle={item.subtitle} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="max-w-[1440px] mx-auto relative w-full h-full rounded-[20px] z-20 mt-32 py-14 lg:py-20"
        id="whyus"
      >
        <div
          ref={selerisBlock}
          className="relative w-full h-auto sm:h-[450px] lg:h-[550px] flex flex-col-reverse sm:flex-row"
        >
          <div className="w-full h-auto bg-white py-8 sm:py-12 lg:py-16">
            <div className="w-full h-full flex flex-col justify-between px-8 gap-y-4 sm:gap-y-0 sm:px-0 sm:pl-12 lg:pl-20 sm:pr-8 lg:pr-20">
              <div className="w-full h-auto">
                <p className="text-[#195279] text-[28px] lg:text-[38px] font-[600]">
                  {t('creditPage.why.title1')} <br className="hidden sm:block" />
                  <span className="text-[#1485CB]">{t('creditPage.why.title2')}</span>
                  <span className="text-[#FDB403]">{t('creditPage.why.title3')}</span>
                </p>
              </div>
              <div className="w-full h-auto">
                <p className="text-[14px] lg:text-[20px] font-[400] text-[#626262] leading-relaxed">
                  {t('creditPage.why.descBefore')}{' '}
                  <span className="font-[600]">{t('creditPage.why.descHighlight')}</span>{' '}
                  {t('creditPage.why.descAfter')}
                </p>
              </div>
              <div className="w-full h-auto">
                <RouterLink to="/book-a-demo">
                  <button className="w-auto h-auto px-8 py-3 bg-[#1485CB] rounded-[8px]">
                    <p className="text-[#FFFFFF] font-[600] text-[14px]">{t('creditPage.why.bookDemo')}</p>
                  </button>
                </RouterLink>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col justify-center w-full h-auto">
            <figure className="flex items-center justify-center w-full h-full">
              <video ref={selerisVideo} muted playsInline preload="auto" loop className="w-full h-full object-cover">
                <source src={kenapaSelerisVideo} type="video/webm" />
              </video>
            </figure>
          </div>
        </div>
      </section>
      <section
        data-aos="fade-up"
        className="max-w-[1440px] mx-auto relative w-full h-auto z-20 max-smallest:mt-8 mt-16 sm:mt-32 px-8 sm:px-12 lg:px-20"
      >
        <div className="w-full h-auto flex max-smallest:flex-col flex-row bg-[#1485CB] gap-3 sm:gap-10 rounded-[24px] py-5 sm:py-10 lg:py-14">
          <div className="w-full sm:w-[60%] h-full flex items-center">
            <div className="w-full h-full flex flex-col items-center justify-center pl-4 sm:pl-12 lg:px-20 max-smallest:gap-y-3 gap-y-5">
              <div className="w-full h-auto flex items-center">
                <p className="text-[#FAFAFA] font-[600] text-[14px] sm:text-[20px] lg:text-[30px] leading-tight">
                  {t('creditPage.cta.title1')} <br className="hidden sm:block" /> {t('creditPage.cta.title2')}
                </p>
              </div>
              <div className="w-full h-auto">
                <p className="text-[#FAFAFA] font-[400] text-[12px] sm:text-[14px] lg:text-[20px]">
                  {t('creditPage.cta.subtitle')}
                </p>
              </div>
            </div>
          </div>
          <div className="max-smallest:w-full w-[70%] sm:w-[45%] lg:w-[40%] h-auto flex items-center justify-center max-smallest:px-4">
            <a href="/book-a-demo" target="_blank" rel="noopener noreferrer" className="max-smallest:w-full h-auto">
              <div className="max-smallest:w-full w-auto h-auto flex flex-row bg-[#FAFAFA] max-smallest:px-0 px-2 sm:px-4 lg:px-14 max-smallest:py-1 py-2 lg:py-3 rounded-[10px]">
                <div className="w-full h-full flex items-center justify-center gap-x-2 md:gap-x-2 text-[#1485CB]">
                  <p className="font-[500] max-smallest:text-[12px] text-[10px] md:text-[16px] lg:text-[24px]">
                    {t('creditPage.cta.button')}
                  </p>
                  <svg
                    className="w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12"
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M28 36L40 24L28 12"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 22.5C10.1716 22.5 9.5 23.1716 9.5 24C9.5 24.8284 10.1716 25.5 11 25.5V24V22.5ZM39.5 24V22.5H11V24V25.5H39.5V24Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
