import type { BlogPagination as BlogPaginationData, BlogPost } from '@/consumeAPI/blogsApi'
import BlogGridCard from './BlogGridCard'
import BlogPagination from './BlogPagination'
import type { ShareControls } from './useBlogList'

const GRID_CLASS =
  'relative z-0 w-full h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:mt-10 gap-5 px-8 md:px-8 xl:px-0'

interface BlogResultsProps {
  variant: 'search' | 'category'
  blogs: BlogPost[]
  pagination: BlogPaginationData
  share: ShareControls
  onChangePage: (page: number) => void
}

export default function BlogResults({ variant, blogs, pagination, share, onChangePage }: BlogResultsProps) {
  const GridTag = variant === 'search' ? 'section' : 'div'

  return (
    <div className="w-full h-auto mt-5">
      <GridTag className={GRID_CLASS}>
        {blogs.map((blog, index) => (
          <BlogGridCard
            key={index}
            blog={blog}
            variant={variant}
            isShareOpen={share.activeShareId === blog.id}
            onToggleShare={share.toggleShare}
            onCopyLink={share.copyLink}
          />
        ))}
      </GridTag>
      <BlogPagination pagination={pagination} onChangePage={onChangePage} />
    </div>
  )
}
