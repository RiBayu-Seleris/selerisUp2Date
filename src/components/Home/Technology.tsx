import { useRef } from 'react'
import { itemBlur, itemPosition } from './Technology/technologyLayout'
import { useTechnologyRotation } from './Technology/useTechnologyRotation'
import TechnologyStack from '@/components/Home/TechnologyStack'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './Technology.module.css'
import { useI18n } from '@/i18n'

const technologyItems = [
  { key: 'what-is-rppg' },
  { key: 'how-it-works' },
  { key: 'machine-learning' },
  { key: 'telemedicine' },
]

export default function Technology() {
  const { t } = useI18n()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { currentIndex, highlightItem, releaseHighlight } = useTechnologyRotation(technologyItems.length, wrapperRef)

  return (
    <div ref={wrapperRef} className="w-full h-auto sm:px-10">
      <div className="w-full h-auto p-[1px] bg-[#D9D9D9] dark:bg-gradient-to-r dark:from-[#17181A] dark:from-45% dark:to-[#565656] shadow-lg rounded-2xl">
        <div className="kartu-teknologi w-full h-auto flex flex-col bg-[#FFFFFF] dark:bg-[#1D1F23] pt-14 pb-14 sm:pb-16 px-8 md:px-12 lg:px-10 xl:px-12 rounded-2xl gap-y-3">
          <div className={classNames(styles.isiTeknologi, 'w-full h-auto')}>
            <div className={classNames(styles.areaJudul, 'w-full h-auto flex flex-col gap-y-3')}>
              <div className="w-full h-auto">
                <p className="text-[#2AB857] font-[500] text-[18px] sm:text-[24px]">{t('home.technology.eyebrow')}</p>
              </div>
              <div className="w-full h-auto lg:pr-20">
                <p className="text-[#195279] font-[400] text-[16px] md:text-[24px] lg:text-[26px] xl:text-[36px] leading-normal tracking-wide dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                  {t('home.technology.titleLine1')} <br className="hidden sm:block" /> {t('home.technology.titleLine2')}
                </p>
              </div>
            </div>
            <div className={classNames(styles.areaGrafik, 'w-full')}>
              <TechnologyStack
                aktif={currentIndex}
                className={classNames(styles.grafikTumpuk)}
                onSorot={highlightItem}
                onLepas={releaseHighlight}
              />
            </div>
            <div
              className={classNames(styles.areaButir, 'relative w-full h-[410px] lg:min-w-0 lg:pr-5')}
              onMouseLeave={releaseHighlight}
            >
              {technologyItems.map((technology, index) => (
                <div
                  key={index}
                  className={classNames('absolute left-0 w-full transition-all duration-500 ease-out', {
                    'z-10': index === currentIndex,
                  })}
                  style={{
                    ...itemPosition(index, currentIndex, technologyItems.length),
                    filter: itemBlur(index, currentIndex),
                  }}
                  onMouseEnter={() => {
                    highlightItem(index)
                  }}
                >
                  <p
                    className={classNames(
                      'font-[500] leading-snug tracking-normal transition-all duration-500 ease-out text-[16px] sm:text-[20px] lg:text-[16px] xl:text-[24px] max-[321px]:!text-[14px] max-[376px]:!text-[14px]',
                      index === currentIndex
                        ? 'text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]'
                        : 'text-[#D6D6D6] dark:text-[#565656] ',
                    )}
                  >
                    {t(`home.technology.items.${technology.key}.title`)}
                  </p>
                  <Transition
                    enterActiveClass="transition-all duration-300 ease-out"
                    enterFromClass="opacity-0 translate-y-1"
                  >
                    {index === currentIndex ? (
                      <div className="absolute left-0 top-full w-full mt-2">
                        <p className="font-[500] text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] text-[12px] sm:text-[16px] lg:text-[12px] xl:text-[16px] xls:text-[18px] max-[321px]:!text-[10px] leading-snug tracking-wide">
                          {t(`home.technology.items.${technology.key}.description`)}
                        </p>
                      </div>
                    ) : null}
                  </Transition>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
