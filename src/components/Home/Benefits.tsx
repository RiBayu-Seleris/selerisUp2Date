import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, MouseEvent } from 'react'
import Transition from '@/components/motion/Transition'
import CardDefault from '@/components/reusable/CardDefault'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './Benefits.module.css'

export interface BenefitsProps extends ComponentPropsWithRef<'div'> {}

interface Benefit {
  icon: string
  key: string
}

const benefitList: Benefit[] = [
  {
    icon: new URL('@/assets/icons/Benefits/Accuracy.png', import.meta.url).href,
    key: 'accuracy',
  },
  {
    icon: new URL('@/assets/icons/Benefits/speed.png', import.meta.url).href,
    key: 'speed',
  },
  {
    icon: new URL('@/assets/icons/Benefits/efficiency.png', import.meta.url).href,
    key: 'efficiency',
  },
  {
    icon: new URL('@/assets/icons/Benefits/testimonial.png', import.meta.url).href,
    key: 'testimonial',
  },
  {
    icon: new URL('@/assets/icons/Benefits/experience.png', import.meta.url).href,
    key: 'experience',
  },
  {
    icon: new URL('@/assets/icons/Benefits/guarantee.png', import.meta.url).href,
    key: 'guarantee',
  },
]

export default function Benefits(props: BenefitsProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const scrollContainer = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0 })
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  function onMouseDown(event: MouseEvent<HTMLDivElement>) {
    const container = event.currentTarget
    drag.current = { active: true, startX: event.pageX - container.offsetLeft, startScroll: container.scrollLeft }
    container.style.cursor = 'grabbing'
    container.style.userSelect = 'none'
    container.classList.remove('snap-x', 'snap-mandatory')
  }

  function onMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!drag.current.active) return
    event.preventDefault()
    const container = event.currentTarget
    const position = event.pageX - container.offsetLeft
    const walk = (position - drag.current.startX) * 1.2
    container.scrollLeft = drag.current.startScroll - walk
  }

  function onMouseUp(event: MouseEvent<HTMLDivElement>) {
    if (!drag.current.active) return
    const container = event.currentTarget
    drag.current.active = false
    container.style.cursor = 'grab'
    container.style.userSelect = ''
    container.classList.add('snap-x', 'snap-mandatory')
  }

  function scrollCarousel(direction: 'left' | 'right') {
    const container = scrollContainer.current
    if (!container) return
    const card = Array.from(container.children).find((child) => child.getBoundingClientRect().width > 0)
    let distance = container.clientWidth * 0.8
    if (card) {
      const style = getComputedStyle(container)
      const gap = parseFloat(style.columnGap || style.gap || '0') || 0
      distance = card.getBoundingClientRect().width + gap
    }
    container.scrollBy({ left: direction === 'right' ? distance : -distance, behavior: 'smooth' })
  }

  useEffect(() => {
    const container = scrollContainer.current
    if (!container) return
    let arrowFrame = 0

    function updateArrows(element: HTMLDivElement) {
      const maxScroll = element.scrollWidth - element.clientWidth
      setCanScrollLeft(element.scrollLeft > 2)
      setCanScrollRight(element.scrollLeft < maxScroll - 2)
    }

    const handleScroll = () => {
      if (arrowFrame) return
      arrowFrame = requestAnimationFrame(() => {
        updateArrows(container)
        arrowFrame = 0
      })
    }

    updateArrows(container)
    container.addEventListener('scroll', handleScroll, { passive: true })
    const observer = new ResizeObserver(() => updateArrows(container))
    observer.observe(container)

    return () => {
      container.removeEventListener('scroll', handleScroll)
      observer.disconnect()
      if (arrowFrame) cancelAnimationFrame(arrowFrame)
    }
  }, [])

  return (
    <div className={classNames('flex flex-col relative w-full dark:bg-[#17181A]', className)} {...rootProps}>
      <div className="flex flex-col gap-y-3 xl:gap-y-5 dark:bg-[#17181A]">
        <div className="flex w-full h-auto justify-center items-center dark:bg-[#17181A]">
          <p
            className={classNames(
              'text-2xl md:text-[32px] lg:text-[44px] xl:text-[44px] font-[500] text-[#195279]',
              'dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA]',
              'dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
            )}
          >
            {t('home.benefits.title')}
          </p>
        </div>
        <div className="flex w-full h-auto justify-center items-center px-10">
          <p
            className={classNames(
              'text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[20px] font-[400]',
              'text-[#1DC457] dark:text-[#6A6A6A] text-center',
            )}
          >
            {t('home.benefits.subtitle')}
          </p>
        </div>
      </div>
      <div className="relative w-full h-auto">
        <div
          className={classNames(
            'hidden xl:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60%',
            'dark:bg-gradient-to-r dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60%',
            'left-0 z-20 rounded-r-2xl',
          )}
        />
        <div
          className={classNames(
            'hidden xl:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60%',
            'dark:bg-gradient-to-l dark:from-[#17181A] dark:from-0% dark:to-[#17181A]/0 dark:to-60%',
            'right-0 z-20 rounded-l-2xl',
          )}
        />
        {(['left', 'right'] as const).map((direction) => {
          const isLeft = direction === 'left'
          const offsetClasses = isLeft ? 'opacity-0 scale-75 -translate-x-3' : 'opacity-0 scale-75 translate-x-3'
          return (
            <Transition
              key={direction}
              enterActiveClass="duration-300 ease-out"
              enterFromClass={offsetClasses}
              leaveActiveClass="duration-200 ease-in"
              leaveToClass={offsetClasses}
            >
              {(isLeft ? canScrollLeft : canScrollRight) ? (
                <button
                  key={direction}
                  onClick={() => scrollCarousel(direction)}
                  aria-label={isLeft ? 'Scroll left' : 'Scroll right'}
                  className={classNames(
                    'flex absolute',
                    isLeft ? 'left-2 lg:left-8' : 'right-2 lg:right-8',
                    'top-1/2 -translate-y-1/2 z-30 w-10 h-10 lg:w-12 lg:h-12 p-2 items-center justify-center',
                    'rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB] dark:border-[#3A3B3D]',
                    'text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white dark:hover:bg-[#3A3B3D]',
                    'transition-all duration-200',
                  )}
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
                    <polyline points={isLeft ? '15 18 9 12 15 6' : '9 18 15 12 9 6'} />
                  </svg>
                </button>
              ) : null}
            </Transition>
          )
        })}
        <div
          ref={scrollContainer}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          className={classNames(
            'relative flex flex-row w-full max-h-screen gap-x-5 md:gap-x-5 lg:gap-x-10 mt-4 md:mt-5 py-5',
            'overflow-x-auto snap-x snap-mandatory sm:pl-10 px-8 sm:pr-10 md:pl-16 md:pr-16 xl:pl-20 xl:pr-16',
            styles.hideScrollbar,
            'cursor-grab',
          )}
        >
          {benefitList.map((benefit, index) => (
            <CardDefault
              key={index}
              icon={benefit.icon}
              title={t(`home.benefits.items.${benefit.key}.title`)}
              body={t(`home.benefits.items.${benefit.key}.body`)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
