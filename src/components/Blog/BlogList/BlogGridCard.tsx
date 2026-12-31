import RouterLink from '@/components/RouterLink'
import type { BlogPost } from '@/consumeAPI/blogsApi'
import { useUtilsStore } from '@/stores/utils'
import BlogShareRow from './BlogShareRow'
import type { ShareId } from './useBlogList'

const FRAMED_OUTER =
  'relative w-full h-full !p-[1px] rounded-[10px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-35% dark:to-[#565656]'
const FRAMED_INNER = 'flex flex-col w-full h-full p-4 rounded-[10px] bg-[#FAFAFA] dark:bg-[#1D1F23]'
const TALL_IMAGE_BOX = 'w-full h-auto xl:h-[170px]'
const FILL_IMAGE = 'w-full h-full object-fill rounded-[10px]'

const CARD_VARIANTS = {
  search: {
    outer: FRAMED_OUTER,
    inner: FRAMED_INNER,
    wrapped: true,
    imageBox: 'w-full h-auto lg:h-[160px]',
    image: 'w-full h-full object-cover lg:object-fill rounded-[10px]',
    labelledCopyLink: true,
  },
  category: {
    outer: FRAMED_OUTER,
    inner: FRAMED_INNER,
    wrapped: true,
    imageBox: TALL_IMAGE_BOX,
    image: FILL_IMAGE,
    labelledCopyLink: true,
  },
  latest: {
    outer:
      'relative w-full h-full grid rounded-[10px] p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:to-[#565656]',
    inner: 'flex flex-col w-full h-auto p-4 rounded-[9px] bg-[#FAFAFA] dark:bg-[#1D1F23]',
    wrapped: false,
    imageBox: TALL_IMAGE_BOX,
    image: FILL_IMAGE,
    labelledCopyLink: false,
  },
}

export type BlogCardVariant = keyof typeof CARD_VARIANTS

interface BlogGridCardProps {
  blog: BlogPost
  variant: BlogCardVariant
  isShareOpen: boolean
  onToggleShare: (id: ShareId) => void
  onCopyLink: (slug?: string) => void
}

export default function BlogGridCard({ blog, variant, isShareOpen, onToggleShare, onCopyLink }: BlogGridCardProps) {
  const utils = useUtilsStore()
  const style = CARD_VARIANTS[variant]
  const content = (
    <div className={style.inner}>
      <RouterLink to={`/blog/${blog.slug}`}>
        <div className={style.imageBox}>
          <img src={blog.cover} alt="BlogImage" className={style.image} />
        </div>
        <div className="flex flex-row w-full h-auto justify-between text-sm text-[#7A7A7A] my-5">
          <div className="flex items-center bg-[#7B61FF]/10 dark:bg-transparent px-4 dark:px-0 rounded-[16px]">
            <p className="text-[12px] md:text-[14px] lg:text-[14px] text-[#7B61FF] dark:text-[#FFFFFF] font-semibold">
              {blog.category_name}
            </p>
          </div>
          <div className="flex items-center bg-[#3758F9] px-5 py-1 rounded-[5px]">
            <p className="text-[#FFFFFF] text-[12px] md:text-[12px] lg:text-[14px]">
              {utils.fromISODate(blog.created_at)}
            </p>
          </div>
        </div>
        <div className="flex w-full h-auto sm:h-[45px] md:h-[50px] lg:h-[55px] text-left overflow-hidden">
          <p className="text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-[500] text-[#111928] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] line-clamp-2">
            {blog.title}
          </p>
        </div>
        <div className="flex w-full h-auto justify-start items-start my-3">
          <p className="text-[12px] lg:text-[14px] text-[#637381] line-clamp-2 lg:line-clamp-2">{blog.synopsis}</p>
        </div>
      </RouterLink>
      <BlogShareRow
        slug={blog.slug}
        views={blog.views}
        comments={blog.comments}
        shareId={blog.id}
        isShareOpen={isShareOpen}
        spacing="card"
        labelledCopyLink={style.labelledCopyLink}
        onToggleShare={onToggleShare}
        onCopyLink={onCopyLink}
      />
    </div>
  )

  if (!style.wrapped) return <div className={style.outer}>{content}</div>

  return (
    <div className={style.outer}>
      <div className="w-full h-auto flex flex-col">{content}</div>
    </div>
  )
}
