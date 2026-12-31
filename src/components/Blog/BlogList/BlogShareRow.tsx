import RouterLink from '@/components/RouterLink'
import CommentIcon from '@/components/icons/Comment'
import EyeIcon from '@/components/icons/Eye'
import ShareIcon from '@/components/icons/Share'
import { useI18n } from '@/i18n'
import { useUtilsStore } from '@/stores/utils'
import shareFrame2Image from '@/assets/images/blog/share-frame2.svg'
import copyLinkImage from '@/assets/images/blog/copy-link.svg'
import linkedinImage from '@/assets/images/blog/linkedin.png'
import facebookImage from '@/assets/images/blog/facebook.png'
import twitterImage from '@/assets/images/blog/twitter.png'
import type { ShareId } from './useBlogList'

const ROW_CLASS = {
  card: 'relative w-full h-auto flex flex-row mt-4 mb-0 xl:mb-0',
  featured: 'relative w-full h-auto flex flex-row mt-4 mb-0 lg:mb-4',
}

interface BlogShareRowProps {
  slug?: string
  views?: number
  comments?: number
  shareId: ShareId
  isShareOpen: boolean
  spacing: keyof typeof ROW_CLASS
  labelledCopyLink: boolean
  onToggleShare: (id: ShareId) => void
  onCopyLink: (slug?: string) => void
}

export default function BlogShareRow({
  slug,
  views,
  comments,
  shareId,
  isShareOpen,
  spacing,
  labelledCopyLink,
  onToggleShare,
  onCopyLink,
}: BlogShareRowProps) {
  const { t } = useI18n()
  const utils = useUtilsStore()

  return (
    <div className={ROW_CLASS[spacing]}>
      <div className="w-auto flex flex-row gap-x-3 justify-start">
        <RouterLink to={`/blog/${slug}`} className="flex flex-row justify-between gap-x-1">
          <div className="w-full h-auto text-[#6E6E6E] dark:text-[#637381] flex items-center">
            <EyeIcon className="w-5 h-5 sm:w-auto sm:h-auto" />
          </div>
          <div className="w-full h-full flex items-center">
            <span className="text-[14px] text-[#6E6E6E] dark:text-[#637381]">{utils.shortNumber(views)}</span>
          </div>
        </RouterLink>
        <RouterLink to={`/blog/${slug}`} className="flex flex-row justify-between gap-x-1">
          <div className="w-full h-auto text-[#6E6E6E] dark:text-[#637381] flex items-center">
            <CommentIcon className="w-5 h-5 sm:w-auto sm:h-auto" />
          </div>
          <div className="w-full h-auto">
            <span className="text-[14px] text-[#6E6E6E] dark:text-[#637381]">{comments}</span>
          </div>
        </RouterLink>
        <div className="relative flex w-full h-auto share-wrapper">
          <div
            className="w-auto h-auto text-[#6E6E6E] dark:text-[#637381] cursor-pointer flex items-center"
            onClick={(event) => {
              event.stopPropagation()
              onToggleShare(shareId)
            }}
          >
            <ShareIcon className="w-5 h-5 sm:w-auto sm:h-auto" />
          </div>
          <div
            style={{ display: isShareOpen ? undefined : 'none' }}
            className="absolute z-30 -left-[65px] md:-left-[63px] lg:-left-[80px] -bottom-[190px] md:-bottom-[190px] lg:-bottom-[220px] xl:-bottom-[230px] w-[150px] lg:w-[180px] h-auto"
          >
            <div className="relative">
              <img src={shareFrame2Image} alt="" srcSet="" className="w-full h-auto object-cover relative" />
              <div className="absolute w-full h-full top-2 lg:top-3 px-5 flex flex-col gap-y-2 sm:gap-y-3 justify-center">
                <div
                  className="w-full h-auto cursor-pointer flex flex-row items-center gap-x-2 lg:gap-x-3"
                  onClick={() => {
                    onCopyLink(slug)
                  }}
                >
                  <div className="w-5 h-auto lg:w-auto lg:h-auto">
                    <img
                      src={copyLinkImage}
                      alt={labelledCopyLink ? 'Copy Link' : ''}
                      srcSet={labelledCopyLink ? undefined : ''}
                    />
                  </div>
                  <div className="w-[70%] h-auto flex items-center">
                    <span className={labelledCopyLink ? 'text-[14px] text-[#8C8C8C]' : 'text-[14px]'}>
                      {t('blog.copyLink')}
                    </span>
                  </div>
                </div>
                <div className="w-full h-[1px] bg-[#EBEBEB]" />
                <div className="w-full h-auto flex flex-col gap-y-4 lg:gap-y-5 cursor-pointer">
                  <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                    <div className="w-5 h-auto lg:w-auto lg:h-auto">
                      <img src={linkedinImage} alt="" srcSet="" />
                    </div>
                    <div className="w-[70%] h-auto flex items-center">
                      <span className="text-[14px]">LinkedIn</span>
                    </div>
                  </div>
                  <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                    <div className="w-5 h-auto lg:w-auto lg:h-auto">
                      <img src={facebookImage} alt="" srcSet="" />
                    </div>
                    <div className="w-[70%] h-auto flex items-center">
                      <span className="text-[14px]">Facebook</span>
                    </div>
                  </div>
                  <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                    <div className="w-5 h-auto lg:w-auto lg:h-auto">
                      <img src={twitterImage} alt="" srcSet="" />
                    </div>
                    <div className="w-[70%] h-auto flex items-center">
                      <span className="text-[14px]">Twitter(X)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
