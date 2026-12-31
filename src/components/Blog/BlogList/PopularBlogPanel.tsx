import RouterLink from '@/components/RouterLink'
import type { BlogPost } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'
import BlogLoadingVideo from './BlogLoadingVideo'

interface PopularBlogPanelProps {
  loading: boolean
  popularError: string | null
  popularBlog: BlogPost[] | null
}

export default function PopularBlogPanel({ loading, popularError, popularBlog }: PopularBlogPanelProps) {
  const { t } = useI18n()
  const utils = useUtilsStore()

  return (
    <div className="hidden lg:flex lg:col-span-4 w-full h-auto bg-[#D9D9D9] !p-[1px] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656] rounded-lg">
      <div className="lg:flex lg:flex-col lg:col-span-4 w-full h-auto rounded-lg gap-y-0 bg-[#FAFAFA] dark:bg-[#1D1F23]">
        <div className="w-full h-auto pt-6 px-6">
          <p className="text-[#195279] font-[500] lg:text-[22px] justify-center dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('blog.mostPopular')}
          </p>
        </div>
        {loading ? (
          <div className="flex justify-center items-center">
            <BlogLoadingVideo />
          </div>
        ) : null}
        {!loading && popularError ? <div className="px-6 pt-4">{popularError}</div> : null}
        {!loading && !popularError && popularBlog ? (
          <div className="flex flex-col w-full h-full mt-4">
            {popularBlog.length > 0 ? (
              <RouterLink to={`/blog/${popularBlog[0].slug}`} className="w-full h-auto">
                <figure className="w-full h-auto">
                  <img src={popularBlog[0].cover} alt="cover" className="w-full h-full object-fill" />
                </figure>
              </RouterLink>
            ) : null}
            <div className="flex flex-col w-full h-full">
              {popularBlog.map((data, index) => (
                <div key={index} className="w-full flex flex-col items-center">
                  <RouterLink to={`/blog/${data.slug}`} className="w-full">
                    <div className="w-full h-auto grid grid-cols-12 pr-10 py-4 justify-start">
                      <div className="col-span-3 w-full flex justify-center">
                        <p className="text-[24px] text-[#8EB3CC]">#{index + 1}</p>
                      </div>
                      <div className="col-span-9 w-full flex flex-col gap-y-2">
                        <p className="text-[#6941C6] dark:text-[#2AB857] text-[14px]">{data.category_name}</p>
                        <p className="text-[#195279] h-[45px] font-[500] text-[16px] leading-snug line-clamp-2 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                          {data.title}
                        </p>
                        <p className="text-[#B8B8B8] dark:text-[#6F6F6F] text-[12px]">
                          {data.author_name} | {utils.fromISODate(data.created_at)}
                        </p>
                      </div>
                    </div>
                  </RouterLink>
                  {index !== popularBlog.length - 1 ? (
                    <div className="w-full h-[0.5px] bg-[#D9D9D9] dark:bg-[#565656]" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
