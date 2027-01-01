import type { ComponentPropsWithRef, MouseEvent } from 'react'
import { useLocation } from 'react-router'
import Tooltip from '@/assets/images/tooltip.png'
import Transition from '@/components/motion/Transition'
import { useScrollStore } from '@/stores/scroll'
import { classNames } from '@/utils/classNames'
import styles from './ScrollTopButton.module.css'
import { useScrollProgressRing } from './ScrollTopButton/useScrollProgressRing'

export interface ScrollTopButtonProps extends ComponentPropsWithRef<'div'> {}

const CIRCUMFERENCE = 2 * Math.PI * 16

export default function ScrollTopButton(props: ScrollTopButtonProps) {
  const { className, onClick, ...attributes } = props
  const scrollStore = useScrollStore()
  const location = useLocation()
  const ringColor = location.pathname === '/product/shield' ? '#0071E7' : '#1AB24F'
  const attachProgressRing = useScrollProgressRing(CIRCUMFERENCE)

  function scrollToTop(event: MouseEvent<HTMLDivElement>) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    onClick?.(event)
  }

  return (
    <Transition name="fade-slide" classes={styles}>
      {scrollStore.isScrolled ? (
        <div
          key="scroll-top"
          onClick={scrollToTop}
          className={classNames(
            'flex fixed justify-center items-center bottom-5 right-5 lg:right-10 w-10 h-10 lg:w-12 lg:h-12',
            'z-50 cursor-pointer rounded-full',
            className,
          )}
          {...attributes}
        >
          <svg viewBox="0 0 36 36" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
            <circle
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-black/10 dark:text-white/20"
            />

            <circle
              ref={attachProgressRing}
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke={ringColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE}
            />
          </svg>

          <img src={Tooltip} alt="Tooltip" className="relative w-[62%] h-[62%] object-contain" />
        </div>
      ) : null}
    </Transition>
  )
}
