import Transition from '@/components/motion/Transition'
import type { IconComponent } from '@/components/icons/iconTypes'
import type { SolutionItem } from '@/Data/SolutionLists'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from '../Solutions.module.css'

interface SolutionCardProps {
  data: SolutionItem
  isActive: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClick: () => void
}

interface DesktopSolutionCardProps extends SolutionCardProps {
  delayIndex: number
}

function SolutionIcon({ icon: Icon }: { icon: IconComponent }) {
  return <Icon className="w-full h-full" />
}

export function DesktopSolutionCard({
  data,
  delayIndex,
  isActive,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: DesktopSolutionCardProps) {
  const { t } = useI18n()

  return (
    <div data-aos="fade-up" data-aos-delay={delayIndex * 80} className="h-full">
      <div
        className={classNames(
          styles.cardWrapper,
          'group relative rounded-2xl h-full p-[1px] cursor-pointer',
          isActive
            ? classNames(styles.isActive, 'border-none')
            : 'bg-[#E6F0ED] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]',
        )}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
      >
        <div className="w-full h-full flex flex-col justify-between bg-white dark:bg-[#1D1F23] rounded-2xl px-5 py-6">
          <div className="w-full h-auto flex flex-col gap-y-4 xl:gap-y-4">
            <div className="w-full h-auto flex justify-start items-start">
              <div
                className={classNames(
                  'w-10 h-10 rounded-md flex justify-center items-center p-2',
                  isActive
                    ? 'bg-[#ADF9C5] dark:bg-[#2AB857] text-[#2AB857] dark:text-[#AFFAC6]'
                    : 'bg-[#ADF9C5] text-[#2AB857]',
                )}
              >
                <SolutionIcon icon={data.icons} />
              </div>
            </div>
            <div className="w-full min-h-12 flex flex-col gap-y-1 xl:gap-y-1.5">
              <span
                className={classNames(
                  'font-[600] text-[14px] xl:text-[20px]',
                  isActive ? 'dark:text-[#2AB857]' : 'text-[#374151] dark:text-[#FAFAFA]',
                )}
              >
                {t(`solutions.${data.slug}.title`)}
              </span>
              <span className="text-[#8E98A8] text-[14px] leading-normal font-[400] solution-animate-group-hover">
                {t(`solutions.${data.slug}.subtitle`)}
              </span>
            </div>
          </div>
          <div className="w-full h-5 mt-4">
            <Transition name="fade-link" classes={styles}>
              {isActive ? (
                <span className="inline-flex items-center gap-x-1.5 text-[#2AB857] text-[12px] xl:text-[14px] font-[500] cursor-pointer">
                  {t('home.solutions.learnMore')} <span>→</span>
                </span>
              ) : null}
            </Transition>
          </div>
        </div>
      </div>
    </div>
  )
}

export function CompactSolutionCard({
  data,
  delayIndex,
  isActive,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: DesktopSolutionCardProps) {
  const { t } = useI18n()

  return (
    <div data-aos="fade-up" data-aos-delay={delayIndex * 80} className="h-full">
      <div
        className={classNames(
          styles.cardWrapper,
          'group relative rounded-2xl h-full p-[1px] cursor-pointer',
          isActive
            ? classNames(styles.isActive, 'border-none')
            : 'bg-[#E6F0ED] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]',
        )}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
      >
        <div className="w-full h-full flex flex-col justify-between bg-white dark:bg-[#1D1F23] rounded-2xl px-5 py-6">
          <div className="w-full h-auto flex flex-col gap-y-4 xl:gap-y-4">
            <div className="w-full h-auto flex justify-start items-start">
              <div
                className={classNames(
                  'w-10 h-10 rounded-md flex justify-center items-center p-2',
                  isActive
                    ? 'bg-[#ADF9C5] dark:bg-[#2AB857] text-[#2AB857] dark:text-[#AFFAC6]'
                    : 'bg-[#ADF9C5] text-[#2AB857]',
                )}
              >
                <SolutionIcon icon={data.icons} />
              </div>
            </div>
            <div className="w-full h-auto flex flex-col gap-y-1">
              <div className="w-full min-h-14 xl:min-h-12 flex flex-col gap-y-1 xl:gap-y-1.5">
                <span
                  className={classNames(
                    'font-[600] text-[14px] xl:text-[20px]',
                    isActive ? 'dark:text-[#2AB857]' : 'text-[#374151] dark:text-[#FAFAFA]',
                  )}
                >
                  {t(`solutions.${data.slug}.title`)}
                </span>
                <span className="text-[#8E98A8] text-[12px] xl:text-[14px] leading-normal font-[400] solution-animate-group-hover">
                  {t(`solutions.${data.slug}.subtitle`)}
                </span>
              </div>
            </div>
          </div>
          <div className="w-full h-5 mt-4 flex items-center">
            <Transition name="fade-link" classes={styles}>
              {isActive ? (
                <span className="inline-flex items-center gap-x-1.5 text-[#2AB857] text-[12px] xl:text-[14px] font-[500] cursor-pointer">
                  {t('home.solutions.learnMore')} <span>→</span>
                </span>
              ) : null}
            </Transition>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MobileSolutionCard({ data, isActive, onMouseEnter, onMouseLeave, onClick }: SolutionCardProps) {
  const { t } = useI18n()

  return (
    <div
      className={classNames(
        styles.cardWrapper,
        'group relative rounded-2xl flex-shrink-0 p-[1px] cursor-pointer w-[80vw] sm:w-[60%] md:w-[460px] snap-center',
        isActive
          ? classNames(styles.isActive, 'border-none')
          : 'bg-[#E6F0ED] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]',
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      <div className="w-full h-full flex flex-col justify-between bg-white dark:bg-[#1D1F23] rounded-2xl px-5 py-6 gap-y-3 lg:gap-y-6">
        <div className="w-full h-auto flex flex-col gap-y-4">
          <div
            className={classNames(
              'w-10 h-10 rounded-md flex justify-center items-center p-2',
              isActive
                ? 'bg-[#ADF9C5] dark:bg-[#2AB857] text-[#2AB857] dark:text-[#AFFAC6]'
                : 'bg-[#ADF9C5] text-[#2AB857]',
            )}
          >
            <SolutionIcon icon={data.icons} />
          </div>
          <div className="w-full flex flex-col gap-y-1.5">
            <span
              className={classNames(
                'font-[600] text-[14px] md:text-[16px]',
                isActive ? 'dark:text-[#2AB857]' : 'text-[#374151] dark:text-[#FAFAFA]',
              )}
            >
              {t(`solutions.${data.slug}.title`)}
            </span>
            <span className="text-[#8E98A8] text-[13px] leading-normal font-[400] solution-animate-group-hover">
              {t(`solutions.${data.slug}.subtitle`)}
            </span>
          </div>
        </div>
        <div className="w-full h-5 lg:mt-4">
          <Transition name="fade-link" classes={styles}>
            {isActive ? (
              <span className="inline-flex items-center gap-x-1.5 text-[#2AB857] text-[13px] font-[500]">
                {t('home.solutions.learnMore')} <span>→</span>
              </span>
            ) : null}
          </Transition>
        </div>
      </div>
    </div>
  )
}
