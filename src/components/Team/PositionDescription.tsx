import { useLocalizedList } from '@/utils/i18nList'
import { useCarousel } from '@/utils/carousel'
import RobotEngineering from '@/assets/images/robot-engineering.png'
import RobotProduct from '@/assets/images/robot-product.png'
import RobotSales from '@/assets/images/robot-sales.png'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './PositionDescription.module.css'
import { useI18n } from '@/i18n'

const positions = [{ robot: RobotProduct }, { robot: RobotSales }, { robot: RobotEngineering }]

export default function PositionDescription() {
  const { t } = useI18n()
  const kantor = useCarousel()
  const localizedPositions = useLocalizedList('team.positions', positions, ['title', 'subtitle', 'description'])
  return (
    <div className="w-full h-auto flex flex-row relative">
      <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-r dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% left-0 top-0 z-30 rounded-r-2xl pointer-events-none" />
      <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-l dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% right-0 top-0 z-30 rounded-l-2xl pointer-events-none" />
      <Transition
        enterActiveClass="duration-300 ease-out"
        enterFromClass="opacity-0 scale-75 -translate-x-3"
        leaveActiveClass="duration-200 ease-in"
        leaveToClass="opacity-0 scale-75 -translate-x-3"
      >
        {kantor.bisaKeKiri ? (
          <button
            onClick={() => {
              kantor.geser('left')
            }}
            aria-label="Scroll left"
            className="flex absolute left-2 lg:left-8 top-1/2 -translate-y-1/2 mt-2.5 z-40 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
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
        {kantor.bisaKeKanan ? (
          <button
            onClick={() => {
              kantor.geser('right')
            }}
            aria-label="Scroll right"
            className="flex absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 mt-2.5 z-40 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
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
        ref={kantor.pasangEl}
        onMouseDown={kantor.seretMulai}
        onMouseMove={kantor.seretGerak}
        onMouseUp={kantor.seretSelesai}
        onMouseLeave={kantor.seretSelesai}
        onDragStart={(event) => {
          event.preventDefault()
        }}
        className={classNames(
          'cursor-grab relative flex flex-row w-full h-auto gap-x-4 lg:gap-x-10 mt-5 overflow-x-auto snap-x snap-mandatory pl-8 pr-8 lg:pl-14 lg:pr-14',
          styles.hideScrollbar,
        )}
      >
        {localizedPositions.map((position, index) => (
          <div
            key={index}
            className="snap-center shrink-0 h-auto w-full md:w-full lg:w-[740px] xl:w-[750px] rounded-[22px]"
          >
            <div className="relative flex w-full h-full bg-[#FFFFFF] dark:bg-[#1D1F23] rounded-[22px] border-[#CFCFCF] border-[0.1px] dark:border-[#FAFAFA]/25 px-6 pt-4 pb-6 lg:pb-8">
              <div className="flex flex-col w-full h-auto gap-y-4 lg:gap-y-6">
                <div className="flex flex-row w-full h-auto gap-x-3.5">
                  <div className="flex h-auto justify-center md:justify-start w-[25%] sm:w-[20%] md:w-[20%] lg:w-[20%]">
                    <img
                      src={position.robot}
                      alt="Robot"
                      className="w-full h-full object-contain object-bottom sm:object-top"
                    />
                  </div>
                  <div className="flex flex-col w-[75%] sm:w-[60%] md:w-[80%] lg:w-[80%] h-auto gap-y-1 sm:gap-y-1 xl:gap-y-2 pt-3 sm:pt-4 lg:pt-5">
                    <div className="flex w-full h-[auto] sm:h-auto justify-start items-start">
                      <p className="text-[14px] sm:text-[20px] md:text-[24px] lg:text-[24px] xl:text-[26px] text-[#2AB857] font-[500] text-center">
                        {t('team.positionTeam', { title: position.title })}
                      </p>
                    </div>
                    <div className="flex w-full h-auto justify-start pr-0 sm:pr-8 md:pr-10 lg:pr-12">
                      <p className="text-[10px] sm:text-[14px] md:text-[14px] lg:text-[16px] leading-relaxed sm:leading-normal md:leading-relaxed md:tracking-widest lg:tracking-wider text-[#89A6BA] font-[400] dark:text-[#6F6F6F] text-start">
                        {position.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex w-full h-auto px-2 sm:px-6">
                  <p className="text-[10px] sm:text-[14px] md:text-[14px] lg:text-[14px] xl:text-[16px] text-[#195279] dark:text-[#FAFAFA] leading-relaxed tracking-normal font-[400] text-justify">
                    {position.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
