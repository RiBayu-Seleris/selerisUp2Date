import RouterLink from '@/components/RouterLink'
import Transition from '@/components/motion/Transition'
import type { BlogPost } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'
import type { Carousel } from '@/utils/carousel'
import { classNames } from '@/utils/classNames'
import BlogLoadingVideo from './BlogLoadingVideo'

interface PopularBlogCarouselProps {
  loading: boolean
  popularBlog: BlogPost[] | null
  populer: Carousel
}

export default function PopularBlogCarousel({ loading, popularBlog, populer }: PopularBlogCarouselProps) {
  const { t } = useI18n()
  const utils = useUtilsStore()

  return (
    <div className="relative hidden md:flex flex-col lg:hidden w-full h-auto mt-10 py-4">
      <div className="w-full h-auto px-8">
        <p className="text-[#195279] font-[500] sm:text-[20px] md:text-[24px] justify-center dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
          {t('blog.mostPopular')}
        </p>
      </div>
      <div className="relative w-full mt-3">
        <Transition
          enterActiveClass="duration-300 ease-out"
          enterFromClass="opacity-0 scale-75 -translate-x-3"
          leaveActiveClass="duration-200 ease-in"
          leaveToClass="opacity-0 scale-75 -translate-x-3"
        >
          {populer.bisaKeKiri ? (
            <button
              onClick={() => {
                populer.geser('left')
              }}
              aria-label="Scroll left"
              className="flex absolute left-2 top-1/2 -translate-y-1/2 -mt-5 z-30 w-10 h-10 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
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
          {populer.bisaKeKanan ? (
            <button
              onClick={() => {
                populer.geser('right')
              }}
              aria-label="Scroll right"
              className="flex absolute right-2 top-1/2 -translate-y-1/2 -mt-5 z-30 w-10 h-10 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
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
          ref={populer.pasangEl}
          className="relative flex flex-row w-full h-auto gap-x-4 sm:gap-x-4 md:gap-x-8 overflow-x-auto snap-x snap-mandatory pb-10 pl-8 pr-8 hide-scrollbar"
        >
          {loading ? (
            <div className="flex justify-center items-center">
              <BlogLoadingVideo />
            </div>
          ) : (
            <>
              {(popularBlog ?? []).map((data, index) => (
                <div
                  key={index}
                  className={classNames(
                    'snap-center shrink-0 relative cursor-default h-auto shadow-md rounded-lg bg-white !p-[1px] dark:bg-gradient-to-bl dark:from-[#17181A] dark:from-25% dark:to-[#565656]',
                    popularBlog?.length === 1 ? 'w-full' : 'w-full md:w-[650px]',
                  )}
                >
                  <RouterLink to={`/blog/${data.slug}`}>
                    <div className="relative h-full w-full p-4 cursor-default shadow-md rounded-lg bg-white dark:bg-[#1D1F23]">
                      <div className="absolute z-20 w-12 h-auto sm:w-14 sm:h-8 flex justify-center items-center bg-[#1AB24F] top-0 right-0 rounded-bl-lg rounded-tr-lg">
                        <p className="text-white text-[16px]">#{index + 1}</p>
                      </div>
                      <div className="relative w-full h-full flex flex-row items-center justify-center gap-x-4 rounded-lg">
                        <div className="w-[40%] h-full flex items-center rounded-lg">
                          <img src={data.cover} alt="" className="w-full h-full rounded-lg" />
                        </div>
                        <div className="w-[60%] sm:h-full flex flex-col items-start gap-y-2 md:gap-y-3 rounded-lg justify-between">
                          <div className="w-full h-[20%] flex items-center">
                            <p className="text-[10px] sm:text-[12px] md:text-[14px] text-[#6941C6] dark:text-[#2AB857] bg-[#7B61FF]/10 dark:bg-transparent px-2 sm:px-4 dark:px-0 rounded-full w-auto h-full flex items-center">
                              {data.category_name}
                            </p>
                          </div>
                          <div className="w-full h-full flex flex-col items-center gap-y-3 sm:gap-y-3">
                            <div className="w-full sm:h-[40px] flex items-center">
                              <p className="text-[10px] sm:text-[14px] md:text-[12px] lg:text-[16px] text-[#111928] leading-relaxed font-[500] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] line-clamp-2">
                                {data.title}
                              </p>
                            </div>
                          </div>
                          <div className="hidden w-full h-auto sm:flex flex-row items-center">
                            <div className="w-full h-[40px] flex items-end">
                              <p className="text-[12px] md:text-[12px] text-[#535862] dark:text-[#6F6F6F]">
                                <span className="font-[600]">{data.author_name}</span> |{' '}
                                {utils.fromISODate(data.created_at)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </RouterLink>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
