import RouterLink from '@/components/RouterLink'
import type { useBlogsApi } from '@/consumeAPI/blogsApi'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'
import BlogLoadingVideo from './BlogLoadingVideo'
import BlogShareRow from './BlogShareRow'
import type { ShareControls } from './useBlogList'

type BlogsApi = ReturnType<typeof useBlogsApi>

interface NewestBlogPanelProps {
  loading: boolean
  newestError: BlogsApi['newestError']
  newestBlog: BlogsApi['newestBlog']
  share: ShareControls
}

export default function NewestBlogPanel({ loading, newestError, newestBlog, share }: NewestBlogPanelProps) {
  const { t } = useI18n()
  const utils = useUtilsStore()
  const shareId = `newest-${newestBlog?.id}`
  const { activeShareId, toggleShare: onToggleShare, copyLink: onCopyLink } = share

  return (
    <div className="w-full h-full col-span-12 lg:col-span-8 rounded-lg bg-[#D9D9D9] p-[1px] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]">
      <div className="relative w-full h-full rounded-lg flex flex-col gap-y-4 px-6 pb-5 lg:pb-0 bg-[#FAFAFA] dark:bg-[#1D1F23]">
        <div className="w-full h-auto pt-6">
          <p className="text-[#195279] dark:text-[#FAFAFA] font-[500] text-[22px] justify-center">{t('misc.news')}</p>
        </div>
        {loading ? (
          <div className="flex justify-center items-center">
            <BlogLoadingVideo />
          </div>
        ) : null}
        {!loading && newestError ? <div className="lg:pb-4">{newestError}</div> : null}
        {!loading && !newestError && newestBlog ? (
          <div className="relative w-full h-auto flex flex-col">
            <RouterLink to={`/blog/${newestBlog.slug}`} className="w-full h-full rounded-lg flex flex-col group">
              <div className="relative flex flex-col">
                <div className="w-full h-auto flex flex-col gap-y-4">
                  <figure className="w-full h-auto">
                    <img
                      src={newestBlog.cover}
                      alt="Newest Blog Cover"
                      className="w-full h-full object-center object-fill rounded-[10px]"
                    />
                  </figure>
                  <div className="w-full h-auto flex flex-row justify-between">
                    <div className="w-full h-auto flex justify-start items-center">
                      <p className="text-[12px] sm:text-[14px] text-[#6941C6] dark:text-[#2AB857] bg-[#7B61FF]/10 dark:bg-transparent px-4 py-1 dark:px-0 rounded-full">
                        {newestBlog.category_name}
                      </p>
                    </div>
                    <div className="w-full h-auto flex justify-end items-center">
                      <p className="text-[12px] sm:text-[14px] text-[#FFFFFF] bg-[#3758F9] px-2 py-1 rounded-md">
                        {utils.fromISODate(newestBlog.created_at)}
                      </p>
                    </div>
                  </div>
                  <div className="w-full h-auto flex flex-col gap-y-5 lg:gap-y-3">
                    <div className="w-full h-auto transition-all duration-300 ease-in">
                      <p className="text-[12px] sm:text-[16px] lg:text-[20px] text-[#111928] font-[500] dark:font-[600] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] line-clamp-2 sm:line-clamp-none">
                        {newestBlog.title}
                      </p>
                    </div>
                    <div className="w-full h-auto">
                      <p className="text-[10px] sm:text-[14px] lg:text-[16px] text-[#637381] font-[400] break-words line-clamp-2 sm:line-clamp-2">
                        {newestBlog.synopsis}
                      </p>
                    </div>
                    <div className="w-full h-auto">
                      <p className="text-[10px] sm:text-[14px] text-[#535862] dark:text-[#637381]">
                        {t('blog.author')} <span className="font-[600]">{newestBlog.author_name}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RouterLink>
            <BlogShareRow
              slug={newestBlog.slug}
              views={newestBlog.views}
              comments={newestBlog.comments}
              shareId={shareId}
              isShareOpen={activeShareId === shareId}
              spacing="featured"
              labelledCopyLink={false}
              onToggleShare={onToggleShare}
              onCopyLink={onCopyLink}
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
