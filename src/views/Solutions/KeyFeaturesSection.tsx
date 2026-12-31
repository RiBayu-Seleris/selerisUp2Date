import { useLayoutEffect, useRef } from 'react'
import type { HTMLAttributes } from 'react'
import Swiper from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'
import girlVideo from '@/assets/videos/girl-video.mp4'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import 'swiper/css'
import 'swiper/css/pagination'

const SWIPER_CLASSES = 'w-full pb-14 cursor-pointer'

export interface KeyFeaturesSectionProps extends HTMLAttributes<HTMLElement> {
  slug: string
  count: number
}

export default function KeyFeaturesSection(props: KeyFeaturesSectionProps) {
  const { slug, count, className, ...attributes } = props
  const { t } = useI18n()
  const swiperRef = useRef<HTMLDivElement>(null)
  const paginationRef = useRef<HTMLDivElement>(null)
  const indexes = Array.from({ length: count }, (_, index) => index)
  const slidePairs: number[][] = []
  for (let index = 0; index < indexes.length; index += 2) {
    slidePairs.push(indexes.slice(index, index + 2))
  }

  useLayoutEffect(() => {
    const swiperElement = swiperRef.current
    const paginationElement = paginationRef.current
    if (!swiperElement || !paginationElement) return

    let containerClasses = 'swiper'
    const swiper = new Swiper(swiperElement, {
      modules: [Autoplay, Pagination],
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      autoplay: { delay: 1500, disableOnInteraction: false },
      pagination: { clickable: true, el: paginationElement },
      _emitClasses: true,
      on: {
        _containerClasses(_swiper, classes) {
          containerClasses = classes
        },
      },
    })
    swiperElement.className = classNames(containerClasses, SWIPER_CLASSES)

    return () => {
      swiper.destroy(true, true)
      swiperElement.className = classNames('swiper', SWIPER_CLASSES)
      paginationElement.className = 'swiper-pagination'
      paginationElement.replaceChildren()
    }
  }, [slidePairs.length])

  return (
    <section
      data-aos="fade-up"
      className={classNames('flex flex-col md:flex-row gap-6 px-8 xl:px-28', className)}
      {...attributes}
    >
      <div className="relative w-full h-auto overflow-hidden rounded-2xl">
        <video
          autoPlay
          loop
          muted
          playsInline
          onContextMenu={(event) => event.preventDefault()}
          className="w-full h-full object-center rounded-2xl"
        >
          <source src={girlVideo} type="video/mp4" />
        </video>
      </div>

      <div
        className={classNames(
          'w-full md:w-[50%] lg:w-[63%] h-auto shrink-0 p-[1px] bg-[#E3E3E3]',
          'dark:bg-gradient-to-br dark:from-[#17181A] dark:to-[#000000]/60 rounded-2xl',
        )}
      >
        <div
          className={classNames(
            'w-full h-full flex flex-col gap-y-6 md:gap-y-10 xl:gap-y-8 px-8 sm:px-10 md:px-0 lg:px-10',
            'py-8 lg:py-0 justify-center md:justify-start lg:justify-center',
            'rounded-2xl bg-[#FAFAFA] dark:bg-[#1D1F23] dark:text-[#E8ECF3]',
          )}
        >
          <p className="text-[#2AB857] font-[500] text-[16px] md:text-[20px] xl:text-[20px] md:px-8 lg:px-0">
            {t('solutionPage.keyFeatures')}
          </p>
          <div
            className={classNames(
              'grid md:hidden lg:grid grid-cols-1 lg:grid-cols-2 gap-x-2 md:gap-x-4 xl:gap-x-5',
              'gap-y-6 sm:gap-y-6 md:gap-y-8 lg:gap-y-10 xl:gap-y-10',
            )}
          >
            {indexes.map((index) => (
              <div key={index + 1} className="w-full h-auto flex flex-col gap-y-1 md:gap-y-1.5 lg:gap-y-2">
                <p
                  className={classNames(
                    'h-auto text-[#2A6993] dark:text-[#2A89CB] font-[500]',
                    'text-[14px] sm:text-[16px] md:text-[16px] xl:text-[18px]',
                  )}
                >
                  {t(`solutions.${slug}.keyFeatures.${index}.title`)}
                </p>
                <p className="text-[#9CA3AF] text-[12px] lg:text-[14px] h-auto">
                  {t(`solutions.${slug}.keyFeatures.${index}.description`)}
                </p>
              </div>
            ))}
          </div>
          <div className="hidden md:block lg:hidden w-full h-auto px-8">
            <div className="w-full h-auto">
              <div ref={swiperRef} className={classNames('swiper', SWIPER_CLASSES)}>
                <div className="swiper-wrapper">
                  {slidePairs.map((pair, slideIndex) => (
                    <div key={slideIndex} className="swiper-slide" data-swiper-slide-index={slideIndex}>
                      <div className="grid grid-cols-1 gap-x-4 gap-y-6">
                        {pair.map((featureIndex) => (
                          <div key={featureIndex} className="w-full h-auto flex flex-col gap-y-1">
                            <p
                              className={classNames(
                                'h-auto text-[#2A6993] dark:text-[#2A89CB] font-[500]',
                                'text-[14px] sm:text-[16px]',
                              )}
                            >
                              {t(`solutions.${slug}.keyFeatures.${featureIndex}.title`)}
                            </p>
                            <p className="text-[#9CA3AF] text-[10px] h-auto">
                              {t(`solutions.${slug}.keyFeatures.${featureIndex}.description`)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div ref={paginationRef} className="swiper-pagination" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
