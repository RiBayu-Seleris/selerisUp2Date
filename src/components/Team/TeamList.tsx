import DescTeamFrame from '@/components/icons/DescCardTeam'
import DarkDescTeamFrame from '@/components/icons/DarkDescCardTeam'
import { useCarousel } from '@/utils/carousel'
import { directorSeniorteams, managementTeam } from './TeamList/teamMembers'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './TeamList.module.css'
import { useI18n } from '@/i18n'

export default function TeamList() {
  const { t } = useI18n()
  const direksi = useCarousel()
  const manajemen = useCarousel()
  return (
    <>
      <div className="flex flex-col w-full h-auto dark:bg-[#17181A]">
        <div className="flex flex-col w-full h-auto justify-center items-center space-y-2 md:px-10 lg:px-10 xl:px-14">
          <p className="px-8 sm:px-0 text-center text-[20px] sm:text-[26px] md:text-[32px] lg:text-[36px] xl:text-[40px] font-[500] text-[#1AB24F] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('misc.directorsTeam')}
          </p>
          <p className="text-[14px] md:text-[18px] lg:text-[18px] xl:text-[20px] px-10 sm:px-0 font-[400] tracking-wider lg:tracking-normal text-[#89A6BA] dark:text-[#6F6F6F] text-center">
            <span className="hidden md:block">
              {t('misc.leadership1')} <br className="md:block lg:hidden" /> {t('misc.leadership2')}
            </span>
            <span className="block md:hidden">
              {t('misc.leadership1')} <br className="hidden sm:block" /> {t('misc.leadershipMobile2')}{' '}
              <br className="block sm:hidden" /> {t('misc.leadershipMobile3')}
            </span>
          </p>
        </div>
        <div className="relative w-full h-auto flex flex-row mt-10">
          <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-r dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% left-0 top-0 z-30 pointer-events-none" />
          <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-l dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% right-0 top-0 z-30 pointer-events-none" />
          <Transition
            enterActiveClass="duration-300 ease-out"
            enterFromClass="opacity-0 scale-75 -translate-x-3"
            leaveActiveClass="duration-200 ease-in"
            leaveToClass="opacity-0 scale-75 -translate-x-3"
          >
            {direksi.bisaKeKiri ? (
              <button
                onClick={() => {
                  direksi.geser('left')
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
            {direksi.bisaKeKanan ? (
              <button
                onClick={() => {
                  direksi.geser('right')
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
            ref={direksi.pasangEl}
            onMouseDown={direksi.seretMulai}
            onMouseMove={direksi.seretGerak}
            onMouseUp={direksi.seretSelesai}
            onMouseLeave={direksi.seretSelesai}
            onDragStart={(event) => {
              event.preventDefault()
            }}
            className={classNames(
              'cursor-grab flex flex-row py-0 w-full h-auto gap-x-5 sm:gap-x-7 md:gap-x-8 lg:gap-x-10 mt-5 overflow-x-auto snap-x snap-mandatory scroll-pl-10 pl-10 pr-10 sm:scroll-pl-10 sm:pl-10 sm:pr-10 lg:scroll-pl-16 lg:pl-16 lg:pr-16',
              styles.hideScrollbar,
            )}
          >
            {directorSeniorteams.map((team, index) => (
              <div key={index} className="snap-center w-auto shrink-0 h-auto rounded-[22px]">
                <div className="relative flex w-full h-auto rounded-[22px] justify-center items-end">
                  <img
                    src={team.image}
                    alt="Photo"
                    className="w-auto h-[200px] sm:h-[260px] md:h-[310px] lg:h-[370px] xl:h-[350px] object-cover bg-no-repeat rounded-[22px]"
                  />
                  <div className="absolute flex w-full h-auto justify-center items-center pb-3">
                    <div className="relative flex justify-center items-center">
                      <DescTeamFrame svgClass="h-auto w-[165px] sm:w-[220px] md:w-[260px] lg:w-[310px] xl:w-[300px] dark:hidden" />
                      <DarkDescTeamFrame svgClass="h-auto w-[165px] sm:w-[220px] md:w-[260px] lg:w-[310px] xl:w-[300px] hidden dark:block" />
                      <div className="absolute flex flex-col w-full h-auto pl-3 lg:pl-5 pt-3 lg:pt-3">
                        <p className="font-[600] text-[#195279] dark:text-[#FFFFFF] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[20px]">
                          {team.name}
                        </p>
                        <p className="font-[500] text-[#195279] dark:text-[#FAFAFA] text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px]">
                          {team.position}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col w-full h-auto mt-24 dark:bg-[#17181A]">
        <div className="flex flex-col w-full h-auto justify-center items-center space-y-2 md:px-10 lg:px-10 xl:px-14">
          <p className="text-[20px] sm:text-[26px] md:text-[32px] lg:text-[36px] xl:text-[40px] font-[500] text-[#1AB24F] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('misc.managementTeam')}
          </p>
          <p className="text-[14px] md:text-[18px] lg:text-[18px] xl:text-[20px] px-10 sm:px-0 font-[400] tracking-wider lg:tracking-normal text-[#89A6BA] dark:text-[#6F6F6F] text-center">
            <span className="hidden md:block">
              {t('misc.leadership1')} <br className="md:block lg:hidden" /> {t('misc.leadership2')}
            </span>
            <span className="block md:hidden">
              {t('misc.leadership1')} <br className="hidden sm:block" /> {t('misc.leadershipMobile2')}{' '}
              <br className="block sm:hidden" /> {t('misc.leadershipMobile3')}
            </span>
          </p>
        </div>
        <div className="relative w-full h-auto flex flex-row mt-10">
          <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-r dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% left-0 top-0 z-30 pointer-events-none" />
          <div className="hidden xl:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60% dark:bg-gradient-to-l dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60% right-0 top-0 z-30 pointer-events-none" />
          <Transition
            enterActiveClass="duration-300 ease-out"
            enterFromClass="opacity-0 scale-75 -translate-x-3"
            leaveActiveClass="duration-200 ease-in"
            leaveToClass="opacity-0 scale-75 -translate-x-3"
          >
            {manajemen.bisaKeKiri ? (
              <button
                onClick={() => {
                  manajemen.geser('left')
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
            {manajemen.bisaKeKanan ? (
              <button
                onClick={() => {
                  manajemen.geser('right')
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
            ref={manajemen.pasangEl}
            onMouseDown={manajemen.seretMulai}
            onMouseMove={manajemen.seretGerak}
            onMouseUp={manajemen.seretSelesai}
            onMouseLeave={manajemen.seretSelesai}
            onDragStart={(event) => {
              event.preventDefault()
            }}
            className={classNames(
              'cursor-grab flex flex-row py-0 w-full h-auto gap-x-5 sm:gap-x-7 md:gap-x-8 lg:gap-x-10 mt-5 overflow-x-auto snap-x snap-mandatory scroll-pl-10 pl-10 pr-10 sm:scroll-pl-10 sm:pl-10 sm:pr-10 lg:scroll-pl-16 lg:pl-16 lg:pr-16',
              styles.hideScrollbar,
            )}
          >
            {managementTeam.map((team, index) => (
              <div key={index} className="snap-center w-auto shrink-0 h-auto rounded-[22px]">
                <div className="relative flex w-full h-auto rounded-[22px] justify-center items-end">
                  <img
                    src={team.image}
                    alt="Photo"
                    className="w-auto h-[200px] sm:h-[260px] md:h-[310px] lg:h-[370px] xl:h-[350px] object-cover bg-no-repeat rounded-[22px]"
                  />
                  <div className="absolute flex w-full h-auto justify-center items-center pb-3">
                    <div className="relative flex justify-center items-center">
                      <DescTeamFrame svgClass="h-auto w-[165px] sm:w-[220px] md:w-[260px] lg:w-[310px] xl:w-[300px] dark:hidden" />
                      <DarkDescTeamFrame svgClass="h-auto w-[165px] sm:w-[220px] md:w-[260px] lg:w-[310px] xl:w-[300px] hidden dark:block" />
                      <div className="absolute flex flex-col w-full h-auto pl-3 lg:pl-5 pt-3 lg:pt-3">
                        <p className="font-[600] text-[#195279] dark:text-[#FFFFFF] text-[12px] sm:text-[14px] md:text-[16px] lg:text-[20px]">
                          {team.name}
                        </p>
                        <p className="font-[500] text-[#195279] dark:text-[#FAFAFA] text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px]">
                          {team.position}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
