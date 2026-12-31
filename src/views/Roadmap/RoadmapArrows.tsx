import Transition from '@/components/motion/Transition'

type ScrollDirection = 'left' | 'right'

interface RoadmapArrowsProps {
  canScrollLeft: boolean
  canScrollRight: boolean
  onScroll: (direction: ScrollDirection) => void
}

export default function RoadmapArrows({ canScrollLeft, canScrollRight, onScroll }: RoadmapArrowsProps) {
  return (
    <>
      <Transition
        enterActiveClass="duration-300 ease-out"
        enterFromClass="opacity-0 scale-75 -translate-x-3"
        leaveActiveClass="duration-200 ease-in"
        leaveToClass="opacity-0 scale-75 -translate-x-3"
      >
        {canScrollLeft ? (
          <button
            onClick={() => {
              onScroll('left')
            }}
            aria-label="Scroll left"
            className="flex absolute left-2 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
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
        {canScrollRight ? (
          <button
            onClick={() => {
              onScroll('right')
            }}
            aria-label="Scroll right"
            className="flex absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200"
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
    </>
  )
}
