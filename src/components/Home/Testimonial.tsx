import type { ComponentPropsWithRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import TestimonialCard from '@/components/reusable/TestimonialCard'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface TestimonialProps extends ComponentPropsWithRef<'div'> {}

interface TestimonialEntry {
  name: string
  position: string
  text: string
}

const modules = [Navigation, Pagination, Autoplay]

const testimonials: TestimonialEntry[] = [
  {
    name: 'Edhie Mulyono',
    position: 'Technical Director - PT Asuransi FPG Indonesia',
    text: `Seleris empowers FPG's technical team with health data insights that were previously inaccessible.
    Its ability to process medical big data,  predict chronic claim patterns,
    and identify high-risk exposures has optimized our health insurance underwriting.
    This is the new foundation for sustainable growth in the industry's most dynamic segment`,
  },
]

export default function Testimonial(props: TestimonialProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()

  return (
    <div className={classNames('flex flex-col dark:bg-[#17181A]', className)} {...rootProps}>
      <div className="relative flex flex-col w-full h-auto px-8 lg:px-12 xl:px-16 gap-y-3">
        <div className="flex w-full h-auto">
          <p className="text-[#2AB857] font-[500] text-[18px] lg:text-[20px]">{t('home.testimonial.eyebrow')}</p>
        </div>
        <div className="flex w-full h-auto">
          <p
            className={classNames(
              'text-[#195279] font-[500] text-[20px] lg:text-[34px] dark:text-transparent dark:bg-clip-text',
              'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
            )}
          >
            {t('home.testimonial.title')}
          </p>
        </div>
      </div>
      <div className="relative w-full h-auto group mt-6">
        <Swiper
          modules={modules}
          navigation={false}
          pagination={{ el: '.custom-pagination', clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          className="w-full"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index} virtualIndex={index} className="px-8 lg:px-12 xl:px-16">
              <TestimonialCard
                name={item.name}
                position={item.position}
                text={item.text}
                className="cursor-grab active:cursor-grabbing"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="custom-pagination mt-4 flex justify-center gap-2" />
      </div>
    </div>
  )
}
