import { SolutionLists } from '@/Data/SolutionLists'
import { useRef, useState } from 'react'
import type { SolutionItem } from '@/Data/SolutionLists'
import { useCarousel } from '@/utils/carousel'
import { useRouterPush } from '@/router/useRouterPush'
import { CompactSolutionCard, DesktopSolutionCard, MobileSolutionCard } from './Solutions/SolutionCards'
import UnderConstructionModal from './Solutions/UnderConstructionModal'
import { useActiveCardGradient } from './Solutions/useActiveCardGradient'
import { useSolutionRotation } from './Solutions/useSolutionRotation'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'

const row1 = SolutionLists.slice(0, 2)
const row2 = SolutionLists.slice(2, 5)
const row3 = SolutionLists.slice(5, 7)

export default function Solutions() {
  const { t } = useI18n()
  const push = useRouterPush()
  const kartu = useCarousel()
  const rootRef = useRef<HTMLDivElement>(null)
  const { activeIndex, onMouseEnter, onMouseLeave } = useSolutionRotation(SolutionLists.length)
  const [showUnderConstructionModal, setShowUnderConstructionModal] = useState(false)

  useActiveCardGradient(rootRef)

  const handleCardClick = (data: SolutionItem) => {
    if (data.isUnderConstruction) {
      setShowUnderConstructionModal(true)
      return
    }
    push(data.url)
  }

  return (
    <div ref={rootRef} className="w-full h-auto flex flex-col gap-y-4 sm:gap-y-5 lg:gap-y-10">
      <div className="w-full h-auto flex flex-col gap-y-1.5 text-center justify-center items-center xl:px-8">
        <p className="text-[20px] text-[#2AB857] font-[500]">{t('home.solutions.eyebrow')}</p>
        <p className="text-[16px] md:text-[32px] lg:text-[34px] xl:text-[46px] tracking-wider text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] font-[500]">
          {t('home.solutions.title')}
        </p>
      </div>
      <div className="w-full h-auto hidden lg:flex flex-col gap-y-4 lg:gap-y-4 lg:px-8 xl:px-16">
        <div className="w-full grid grid-cols-2 gap-4">
          {row1.map((data, i) => (
            <DesktopSolutionCard
              key={data.id}
              data={data}
              delayIndex={i}
              isActive={SolutionLists.indexOf(data) === activeIndex}
              onMouseEnter={() => onMouseEnter(SolutionLists.indexOf(data))}
              onMouseLeave={onMouseLeave}
              onClick={() => handleCardClick(data)}
            />
          ))}
        </div>
        <div className="w-full grid grid-cols-3 gap-4">
          {row2.map((data, i) => (
            <CompactSolutionCard
              key={data.id}
              data={data}
              delayIndex={i}
              isActive={SolutionLists.indexOf(data) === activeIndex}
              onMouseEnter={() => onMouseEnter(SolutionLists.indexOf(data))}
              onMouseLeave={onMouseLeave}
              onClick={() => handleCardClick(data)}
            />
          ))}
        </div>
        <div className="w-full grid grid-cols-2 gap-4">
          {row3.map((data, i) => (
            <DesktopSolutionCard
              key={data.id}
              data={data}
              delayIndex={i}
              isActive={SolutionLists.indexOf(data) === activeIndex}
              onMouseEnter={() => onMouseEnter(SolutionLists.indexOf(data))}
              onMouseLeave={onMouseLeave}
              onClick={() => handleCardClick(data)}
            />
          ))}
        </div>
      </div>
      <div className="relative lg:hidden w-full">
        <Transition
          enterActiveClass="duration-300 ease-out"
          enterFromClass="opacity-0 scale-75 -translate-x-3"
          leaveActiveClass="duration-200 ease-in"
          leaveToClass="opacity-0 scale-75 -translate-x-3"
        >
          {kartu.bisaKeKiri ? (
            <button
              onClick={() => {
                kartu.geser('left')
              }}
              aria-label="Scroll left"
              className="flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          ) : null}
        </Transition>
        <Transition
          enterActiveClass="duration-300 ease-out"
          enterFromClass="opacity-0 scale-75 translate-x-3"
          leaveActiveClass="duration-200 ease-in"
          leaveToClass="opacity-0 scale-75 translate-x-3"
        >
          {kartu.bisaKeKanan ? (
            <button
              onClick={() => {
                kartu.geser('right')
              }}
              aria-label="Scroll right"
              className="flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          ) : null}
        </Transition>
        <div
          ref={kartu.pasangEl}
          className="relative flex flex-row w-full gap-x-4 py-5 overflow-x-auto snap-x snap-mandatory pl-8 pr-8 sm:pl-10 sm:pr-10 md:pl-8 md:pr-8 hide-scrollbar"
        >
          {SolutionLists.map((data, index) => (
            <MobileSolutionCard
              key={index}
              data={data}
              isActive={SolutionLists.indexOf(data) === activeIndex}
              onMouseEnter={() => onMouseEnter(index)}
              onMouseLeave={onMouseLeave}
              onClick={() => handleCardClick(data)}
            />
          ))}
        </div>
      </div>
      <UnderConstructionModal open={showUnderConstructionModal} onClose={() => setShowUnderConstructionModal(false)} />
    </div>
  )
}
