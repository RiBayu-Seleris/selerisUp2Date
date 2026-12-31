import { useEffect, useState } from 'react'
import type { ComponentPropsWithRef, MouseEvent } from 'react'
import { useLocation } from 'react-router'
import Tooltip from '@/assets/images/tooltip.png'
import Transition from '@/components/motion/Transition'
import { useScrollStore } from '@/stores/scroll'
import { classNames } from '@/utils/classNames'
import styles from './ScrollTopButton.module.css'

export interface ScrollTopButtonProps extends ComponentPropsWithRef<'div'> {}

const CIRCUMFERENCE = 2 * Math.PI * 16

export default function ScrollTopButton(props: ScrollTopButtonProps) {
  const { className, onClick, ...attributes } = props
  const scrollStore = useScrollStore()
  const location = useLocation()
  const ringColor = location.pathname === '/product/shield' ? '#0071E7' : '#1AB24F'
  const [progress, setProgress] = useState(0)
  const ringOffset = CIRCUMFERENCE * (1 - progress / 100)

  useEffect(() => {
    let frameId: number | null = null

    function updateProgress() {
      const position = window.scrollY || document.documentElement.scrollTop
      const scrollable = document.documentElement.scrollHeight - document.documentElement.clientHeight

      if (scrollable <= 0) {
        setProgress(0)
        return
      }

      const remainingDistance = scrollable - position
      setProgress(remainingDistance <= 2 ? 100 : (position / scrollable) * 100)
    }

    function handleScroll() {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        updateProgress()
        frameId = null
      })
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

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
              cx="18"
              cy="18"
              r="16"
              fill="none"
              stroke={ringColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={ringOffset}
              className="transition-[stroke-dashoffset] duration-100 ease-out"
            />
          </svg>

          <img src={Tooltip} alt="Tooltip" className="relative w-[62%] h-[62%] object-contain" />
        </div>
      ) : null}
    </Transition>
  )
}
