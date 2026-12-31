import type { useBlogsApi, BlogPost } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import type { Carousel } from '@/utils/carousel'
import BlogGridCard from './BlogGridCard'
import BlogLoadingVideo from './BlogLoadingVideo'
import BlogPagination from './BlogPagination'
import NewestBlogPanel from './NewestBlogPanel'
import PopularBlogCarousel from './PopularBlogCarousel'
import PopularBlogPanel from './PopularBlogPanel'
import type { ShareControls } from './useBlogList'

interface LatestBlogsProps {
  api: ReturnType<typeof useBlogsApi>
  blogs: BlogPost[]
  populer: Carousel
  share: ShareControls
  onChangePage: (page: number) => void
}

export default function LatestBlogs({ api, blogs, populer, share, onChangePage }: LatestBlogsProps) {
  const { t } = useI18n()
  const { loading, pagination, newestBlog, newestError, popularBlog, popularError } = api

  return (
    <div className="w-full h-auto mt-10">
      <section className="w-full h-auto flex flex-col lg:grid lg:grid-cols-12 gap-x-5 xl:gap-x-5 px-8 md:px-8 lg:px-8 xl:px-0">
        <NewestBlogPanel loading={loading} newestError={newestError} newestBlog={newestBlog} share={share} />
        <PopularBlogPanel loading={loading} popularError={popularError} popularBlog={popularBlog} />
      </section>
      <PopularBlogCarousel loading={loading} popularBlog={popularBlog} populer={populer} />
      {pagination?.last_page ? (
        <div className="w-full h-auto mb-2 lg:mb-4 text-sm text-[#6E6E6E] px-8 lg:px-0 mt-20 md:mt-0 lg:mt-14 relative z-0">
          <p className="text-[20px] font-[400]">
            {t('blog.pageOf', { current: pagination.current_page, last: pagination.last_page })}
          </p>
        </div>
      ) : null}
      <section
        id="blogSection"
        className="relative z-0 w-full h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-8 md:px-8 xl:px-0"
      >
        {loading ? (
          <div className="w-full flex justify-center items-center">
            <BlogLoadingVideo />
          </div>
        ) : null}
        {blogs.map((blog, index) => (
          <BlogGridCard
            key={index}
            blog={blog}
            variant="latest"
            isShareOpen={share.activeShareId === blog.id}
            onToggleShare={share.toggleShare}
            onCopyLink={share.copyLink}
          />
        ))}
      </section>
      <BlogPagination pagination={pagination} onChangePage={onChangePage} />
    </div>
  )
}
