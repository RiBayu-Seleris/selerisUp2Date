import ShareIcon from '@/components/icons/Share'
import copyLinkImage from '@/assets/images/blog/copy-link.svg'
import facebookImage from '@/assets/images/blog/facebook.png'
import linkedinImage from '@/assets/images/blog/linkedin.png'
import shareFrame2Image from '@/assets/images/blog/share-frame2.svg'
import twitterImage from '@/assets/images/blog/twitter.png'
import { useI18n } from '@/i18n'

interface BlogShareMenuProps {
  isOpen: boolean
  onToggle: () => void
  onCopyLink: () => void
}

export default function BlogShareMenu({ isOpen, onToggle, onCopyLink }: BlogShareMenuProps) {
  const { t } = useI18n()

  return (
    <div className="relative flex w-auto h-auto share-wrapper justify-end">
      <div
        className="w-auto h-auto text-[#6E6E6E] dark:text-[#637381] cursor-pointer mr-5 lg:mr-0"
        onClick={(event) => {
          event.stopPropagation()
          onToggle()
        }}
      >
        <ShareIcon className="w-auto h-6 sm:w-auto sm:h-8 md:w-auto md:h-7 lg:w-8 lg:h-full p-0.5" />
      </div>
      <div
        style={{ display: isOpen ? undefined : 'none' }}
        className="absolute z-30 -right-[40px] sm:-right-[40px] md:-right-[35px] lg:-right-[75px] -bottom-[190px] md:-bottom-[190px] lg:-bottom-[220px] xl:-bottom-[230px] w-[150px] lg:w-[180px] h-auto"
      >
        <div className="relative">
          <img src={shareFrame2Image} alt="" srcSet="" className="w-full h-auto object-cover relative" />
          <div className="absolute w-full h-full top-2 lg:top-3 px-5 flex flex-col gap-y-3 sm:gap-y-3 justify-center">
            <div
              className="w-full h-auto cursor-pointer flex flex-row items-center gap-x-2 lg:gap-x-3"
              onClick={onCopyLink}
            >
              <div className="w-5 h-auto lg:w-auto lg:h-auto">
                <img src={copyLinkImage} alt="Copy link" />
              </div>
              <div className="w-[70%] h-auto flex items-center">
                <span className="text-[14px] text-[#8C8C8C]">{t('blog.copyLink')}</span>
              </div>
            </div>
            <div className="w-full h-[1px] bg-[#EBEBEB]" />
            <div className="w-full h-auto flex flex-col gap-y-4 lg:gap-y-5 cursor-pointer">
              <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                <div className="w-5 h-auto lg:w-auto lg:h-auto">
                  <img src={linkedinImage} alt="" srcSet="" />
                </div>
                <div className="w-[70%] h-auto flex items-center">
                  <span className="text-[14px] text-[#8C8C8C]">LinkedIn</span>
                </div>
              </div>
              <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                <div className="w-5 h-auto lg:w-auto lg:h-auto">
                  <img src={facebookImage} alt="" srcSet="" />
                </div>
                <div className="w-[70%] h-auto flex items-center">
                  <span className="text-[14px] text-[#8C8C8C]">Facebook</span>
                </div>
              </div>
              <div className="w-full h-auto cursor-pointer flex flex-row gap-x-2 lg:gap-x-3">
                <div className="w-5 h-auto lg:w-auto lg:h-auto">
                  <img src={twitterImage} alt="" srcSet="" />
                </div>
                <div className="w-[70%] h-auto flex items-center">
                  <span className="text-[14px] text-[#8C8C8C]">Twitter(X)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
