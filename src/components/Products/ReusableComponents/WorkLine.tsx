import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { classNames } from '@/utils/classNames'
import Transition from '@/components/motion/Transition'
import styles from './WorkLine.module.css'

export interface WorkLineProps {
  circleColor?: string
  textcolor?: string
  title?: string
  description?: string
  isLast?: boolean
  index?: number
  growCard?: boolean
  descriptionClass?: string
  children?: ReactNode
}

const VISIBLE_WIDTH_RATIO = 0.6
const OBSERVER_THRESHOLDS = [0, 0.1, 0.25, 0.4, 0.5, 1]

export default function WorkLine({
  circleColor,
  textcolor,
  title,
  description,
  isLast = false,
  index,
  growCard = false,
  descriptionClass = 'text-[10px] md:text-[14px] lg:text-[18px]',
  children,
}: WorkLineProps) {
  const [showContent, setShowContent] = useState(false)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (index === 0) setShowContent(true)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const horizontalRatio = entry.intersectionRect.width / entry.boundingClientRect.width
          setShowContent(horizontalRatio >= VISIBLE_WIDTH_RATIO)
        })
      },
      { root: null, threshold: OBSERVER_THRESHOLDS },
    )
    if (lineRef.current) observer.observe(lineRef.current)
    return () => observer.disconnect()
  }, [index])

  return (
    <div ref={lineRef} className="w-auto h-auto flex items-center">
      <div className="relative flex flex-row w-auto h-full">
        <div
          className={classNames(
            'absolute w-full justify-center flex pt-8',
            growCard ? 'top-1/2 h-auto md:px-6' : 'h-1/2 bottom-[0px]',
          )}
        >
          <Transition name="fade" classes={styles}>
            {showContent ? (
              <div className={classNames('relative w-full', growCard ? 'h-auto' : 'h-full md:w-auto md:h-auto')}>
                {children}
                <div
                  className={classNames(
                    'absolute w-full h-full top-0 flex flex-col justify-center items-center',
                    growCard
                      ? 'px-5 md:px-6 lg:px-8 gap-y-1 lg:gap-y-2 pt-5 sm:pt-6 md:pt-6 lg:pt-8'
                      : 'px-6 lg:px-8 gap-y-2.5 lg:gap-y-2 pt-8 sm:pt-9 md:pt-7 lg:pt-8',
                  )}
                >
                  <div className="w-full h-[10px] sm:h-[15px] md:h-[20px] lg:h-[35px] flex justify-center items-start">
                    <p className={classNames([`${textcolor} text-center text-[12px] md:text-[16px] lg:text-[22px] `])}>
                      {title}
                    </p>
                  </div>
                  <div className={classNames('w-full flex justify-center', growCard ? 'h-auto' : 'h-[50px]')}>
                    <p className={classNames(`text-center ${descriptionClass} text-[#6F6F6F]`)}>{description}</p>
                  </div>
                </div>
              </div>
            ) : null}
          </Transition>
        </div>
        <div className="w-[90px] md:w-36 lg:w-44 h-auto flex items-center">
          <div className="w-full h-[2.5px] bg-[#868686] rounded-full" />
        </div>
        <div className="relative w-auto h-auto rounded-full flex items-center">
          <div
            className={classNames([
              `w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 p-[5px] sm:p-[6px] md:p-[6px] lg:p-[8px] rounded-full ${circleColor} cursor-pointer`,
            ])}
          >
            <div
              className={classNames(
                'w-full h-full rounded-full transition-all duration-500 ease-in-out',
                showContent
                  ? 'bg-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.8)]'
                  : 'bg-transparent scale-100 opacity-70',
              )}
            />
          </div>
        </div>
        <div className="w-[90px] md:w-36 lg:w-44 h-auto flex items-center">
          {!isLast ? <div className="w-full h-[2.5px] bg-[#868686] rounded-full" /> : null}
        </div>
      </div>
    </div>
  )
}
