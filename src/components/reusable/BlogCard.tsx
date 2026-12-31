import type { ComponentPropsWithRef } from 'react'
import RouterLink from '@/components/RouterLink'
import { formatNumber } from '@/components/Helper/numberFormat'
import CommentIcon from '@/components/icons/Comment'
import EyeIcon from '@/components/icons/Eye'
import LikeIcon from '@/components/icons/Like'
import ShareIcon from '@/components/icons/Share'
import { classNames } from '@/utils/classNames'
import { bersihkanHtml } from '@/utils/sanitizeHtml'

export interface BlogCardProps extends Omit<ComponentPropsWithRef<'a'>, 'href'> {
  image?: string
  title?: string
  category?: string
  date?: string
  description?: string
  slug?: string
  likes?: number
  views?: number
  comments?: number
}

export default function BlogCard(props: BlogCardProps) {
  const { image, title, category, date, description, slug, likes, views, comments, className, ...attributes } = props

  return (
    <RouterLink
      to={`/blog/${slug}`}
      className={classNames('flex flex-col w-full px-8 md:px-0 h-auto', className)}
      {...attributes}
    >
      <div className="w-full h-[200px]">
        <img src={image} alt={title} className="w-full h-full object-cover rounded-[10px]" />
      </div>
      <div className="flex flex-row w-full h-auto justify-between text-sm text-[#7A7A7A] my-5">
        <div className="flex items-center bg-[#7B61FF]/10 dark:bg-transparent px-4 dark:px-0 rounded-[16px]">
          <p className="lg:text-[12px] text-[#7B61FF] dark:text-[#FFFFFF] font-semibold">{category}</p>
        </div>
        <div className="flex items-center bg-[#3758F9] px-5 py-1 rounded-[5px]">
          <p className="text-[#FFFFFF] lg:text-[12px]">{date}</p>
        </div>
      </div>
      <div className="flex w-full h-[65px] text-left">
        <p
          className={classNames(
            'lg:text-[17px] font-[600] text-[#111928] dark:text-transparent dark:bg-clip-text',
            'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
          )}
        >
          {title}
        </p>
      </div>
      <div className="flex w-full h-[100px] justify-start items-start">
        <div
          className="prose max-w-none line-clamp-3 text-[14px] font-[400] text-[#637381] dark:text-[#6F6F6F]"
          dangerouslySetInnerHTML={{ __html: bersihkanHtml(description) }}
        />
      </div>
      <div className="flex flex-row justify-between w-full h-auto py-2">
        <div className="w-[90%] h-auto">
          <div className="flex flex-row gap-x-5">
            <div className="flex flex-row justify-between gap-x-1">
              <div className="w-full h-auto text-[#6E6E6E] dark:text-[#B2AEAE]">
                <LikeIcon />
              </div>
              <div className="w-full h-auto">
                <span className="text-[#6E6E6E] dark:text-[#B2AEAE]">{formatNumber(likes)}</span>
              </div>
            </div>
            <div className="flex flex-row justify-between gap-x-1">
              <div className="w-full h-auto text-[#6E6E6E] dark:text-[#B2AEAE]">
                <EyeIcon />
              </div>
              <div className="w-full h-auto">
                <span className="text-[#6E6E6E] dark:text-[#B2AEAE]">{formatNumber(views)}</span>
              </div>
            </div>
            <div className="flex flex-row justify-between gap-x-1">
              <div className="w-full h-auto text-[#6E6E6E] dark:text-[#B2AEAE]">
                <CommentIcon />
              </div>
              <div className="w-full h-auto">
                <span className="text-[#6E6E6E] dark:text-[#B2AEAE]">{formatNumber(comments)}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[10%] h-auto text-[#6E6E6E] dark:text-[#B2AEAE]">
          <ShareIcon />
        </div>
      </div>
    </RouterLink>
  )
}
