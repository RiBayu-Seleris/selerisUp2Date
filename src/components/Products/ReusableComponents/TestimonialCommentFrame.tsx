import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import TestimonialCard from '@productComponents/TestimonialCard'

export interface ProductTestimonial {
  comment: string
  authorName: string
  authorPosition: string
}

export interface TestimonialCommentFrameProps {
  Testimonials: ProductTestimonial[]
}

const SWIPER_MODULES = [Navigation, Pagination, Autoplay]
const PAGINATION_OPTIONS = { el: '.custom-pagination', clickable: true }
const AUTOPLAY_OPTIONS = { delay: 3000, disableOnInteraction: false }
const TESTIMONIALS_PER_SLIDE = 4

export default function TestimonialCommentFrame({ Testimonials }: TestimonialCommentFrameProps) {
  const groupIndexes = Array.from(
    { length: Math.ceil(Testimonials.length / TESTIMONIALS_PER_SLIDE) },
    (_, groupIndex) => groupIndex,
  )

  return (
    <>
      <div className="w-full h-auto hidden lg:flex lg:flex-col">
        <Swiper
          modules={SWIPER_MODULES}
          navigation={false}
          pagination={PAGINATION_OPTIONS}
          autoplay={AUTOPLAY_OPTIONS}
          slidesPerView={1}
          className="w-full h-auto mt-8"
        >
          {groupIndexes.map((groupIndex) => (
            <SwiperSlide key={groupIndex}>
              <div className="grid grid-cols-2 gap-x-10 gap-y-8 px-8">
                {Testimonials.slice(
                  groupIndex * TESTIMONIALS_PER_SLIDE,
                  groupIndex * TESTIMONIALS_PER_SLIDE + TESTIMONIALS_PER_SLIDE,
                ).map((testimonial, index) => (
                  <TestimonialCard
                    key={index}
                    comment={testimonial.comment}
                    authorName={testimonial.authorName}
                    authorPosition={testimonial.authorPosition}
                    className="cursor-grab active:cursor-grabbing"
                  />
                ))}
              </div>
            </SwiperSlide>
          ))}
          <div className="custom-pagination md:mt-8 flex justify-center gap-2" />
        </Swiper>
      </div>
      <div className="w-full h-auto flex flex-col lg:hidden">
        <Swiper
          modules={SWIPER_MODULES}
          navigation={false}
          slidesPerView={1}
          pagination={PAGINATION_OPTIONS}
          autoplay={AUTOPLAY_OPTIONS}
          className="w-full h-auto cursor-grab active:cursor-grabbing mt-4 md:mt-8"
        >
          {Testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="px-8 py-5">
              <TestimonialCard
                comment={testimonial.comment}
                authorName={testimonial.authorName}
                authorPosition={testimonial.authorPosition}
              />
            </SwiperSlide>
          ))}
          <div className="custom-pagination mt-4 flex justify-center gap-2" />
        </Swiper>
      </div>
    </>
  )
}
