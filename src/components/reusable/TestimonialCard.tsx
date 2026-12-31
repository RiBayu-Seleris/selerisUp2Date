import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './TestimonialCard.module.css'

export interface TestimonialCardProps extends ComponentPropsWithRef<'div'> {
  name?: string
  position?: string
  text?: string
}

const OVERLAP = 8
const QUOTE_BAND = [0.6, 0.25] as const
const REVEAL_IN = 0.85
const REVEAL_OUT = 0.96

function bandProgress(element: Element, [from, to]: readonly [number, number], viewportHeight: number): number {
  const top = element.getBoundingClientRect().top
  const progress = (viewportHeight * from - top) / (viewportHeight * (from - to))
  return Math.min(Math.max(progress, 0), 1)
}

function visibilityAt(element: Element | null, viewportHeight: number): boolean | undefined {
  if (!element) return
  const top = element.getBoundingClientRect().top
  if (top <= viewportHeight * REVEAL_IN) return true
  if (top >= viewportHeight * REVEAL_OUT) return false
}

export default function TestimonialCard(props: TestimonialCardProps) {
  const { name, position, text, className, style, ref, ...attributes } = props
  const root = useRef<HTMLDivElement>(null)
  const nameElement = useRef<HTMLHeadingElement>(null)
  const positionElement = useRef<HTMLParagraphElement>(null)
  const [quoteProgress, setQuoteProgress] = useState(0)
  const [nameVisible, setNameVisible] = useState(false)
  const [positionVisible, setPositionVisible] = useState(false)
  const words = String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  const rootStyle = {
    '--pw': quoteProgress,
    '--span': words.length + OVERLAP,
    '--overlap': OVERLAP,
    ...style,
  } as CSSProperties

  useImperativeHandle(ref, () => root.current!, [])

  useEffect(() => {
    let frame: number | null = null

    function update() {
      frame = null
      if (!root.current) return

      const viewportHeight = window.innerHeight || document.documentElement.clientHeight
      setQuoteProgress(bandProgress(root.current, QUOTE_BAND, viewportHeight))
      const nameVisibility = visibilityAt(nameElement.current, viewportHeight)
      const positionVisibility = visibilityAt(positionElement.current, viewportHeight)
      if (nameVisibility !== undefined) setNameVisible(nameVisibility)
      if (positionVisibility !== undefined) setPositionVisible(positionVisibility)
    }

    function onScroll() {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (frame !== null) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      ref={root}
      style={rootStyle}
      className={classNames(
        'w-full h-full lg:min-h-[280px] xl:min-h-[270px] p-[1px] bg-[#D9D9D9]',
        'dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656] shadow-sm rounded-lg',
        className,
      )}
      {...attributes}
    >
      <div
        className={classNames(
          'w-full h-full flex flex-col justify-between px-6 lg:px-8 py-6 lg:py-8 rounded-lg shadow-sm',
          'bg-[#FFFFFF] dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25',
        )}
      >
        <div className="flex flex-col w-full h-auto">
          <svg
            className="w-6 h-6 md:w-8 md:h-8 mb-3 md:mb-4 text-[#91BBD8] dark:text-[#FAFAFA]"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d={
                'M7.17 6A4.17 4.17 0 0 0 3 10.17v3.33A4.17 4.17 0 0 0 7.17 17.67H9V10H6.67v-.83' +
                'c0-.96.78-1.75 1.75-1.75H9V6H7.17zM17.17 6A4.17 4.17 0 0 0 13 10.17v3.33' +
                'A4.17 4.17 0 0 0 17.17 17.67H19V10h-2.33v-.83c0-.96.78-1.75 1.75-1.75H19V6h-1.83z'
              }
            />
          </svg>
          <p
            className={classNames(
              'text-[14px] sm:text-[16px] md:text-[18px] lg:text-[19px] xl:text-[21px]',
              'text-[#535862] dark:text-[#FAFAFA] leading-relaxed',
            )}
          >
            {words.map((word, index) => (
              <span key={index} className={styles.revealWord} style={{ '--i': index } as CSSProperties}>
                {`${word} `}
              </span>
            ))}
          </p>
        </div>
        <div className="flex flex-col w-full h-auto gap-y-1 mt-6">
          <h3
            ref={nameElement}
            className={classNames(
              styles.revealBlock,
              'text-[14px] md:text-[18px] lg:text-[20px] font-[500] text-[#195279] dark:text-[#FAFAFA]',
              nameVisible && styles.isVisible,
            )}
          >
            {name}
          </h3>
          <p
            ref={positionElement}
            className={classNames(
              styles.revealBlock,
              styles.revealDelay,
              'text-[13px] md:text-[15px] lg:text-[16px] text-[#717276]',
              positionVisible && styles.isVisible,
            )}
          >
            {position}
          </p>
        </div>
      </div>
    </div>
  )
}
