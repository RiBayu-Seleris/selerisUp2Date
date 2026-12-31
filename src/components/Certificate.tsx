import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, MouseEvent } from 'react'
import { useLocalizedList } from '@/utils/i18nList'
import CertCard from '@/components/reusable/CertCard'
import MobileCert from '@/components/CertificateMobile'
import type { CertificateMobileItem } from '@/components/CertificateMobile'
import Transition from '@/components/motion/Transition'
import { certificateData } from '@/Data/CertData'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './Certificate.module.css'

export interface CertificateProps extends ComponentPropsWithRef<'div'> {}

interface DragState {
  isDragging: boolean
  startX: number
  scrollLeft: number
}

const CARD_WIDTH = 335 + 24
const CERTIFICATE_FIELDS = ['titleBefore', 'subtitleBefore', 'titleAfter', 'description'] as const

export default function Certificate(props: CertificateProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const localizedCertificates: CertificateMobileItem[] = useLocalizedList(
    'certificates',
    certificateData,
    CERTIFICATE_FIELDS,
  )
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const drag = useRef<DragState>({ isDragging: false, startX: 0, scrollLeft: 0 })
  const [bisaKeKiri, setBisaKeKiri] = useState(false)
  const [bisaKeKanan, setBisaKeKanan] = useState(false)

  function handleMouseDown(event: MouseEvent<HTMLDivElement>) {
    const container = event.currentTarget
    drag.current = {
      isDragging: true,
      startX: event.pageX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
    }
    container.style.cursor = 'grabbing'
    container.style.userSelect = 'none'
    container.classList.remove('snap-x', 'snap-mandatory')
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!drag.current.isDragging) return
    event.preventDefault()
    const container = event.currentTarget
    const pointerX = event.pageX - container.offsetLeft
    const distance = (pointerX - drag.current.startX) * 1.2
    container.scrollLeft = drag.current.scrollLeft - distance
  }

  function handleMouseUp() {
    const container = scrollContainerRef.current
    if (!container) return
    drag.current.isDragging = false
    container.style.cursor = 'grab'
    container.style.userSelect = ''
    container.classList.add('snap-x', 'snap-mandatory')
  }

  function handleMouseLeave() {
    if (drag.current.isDragging) handleMouseUp()
  }

  function scrollCarousel(direction: 'left' | 'right') {
    scrollContainerRef.current?.scrollBy({
      left: direction === 'right' ? CARD_WIDTH : -CARD_WIDTH,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return
    let frameId: number | null = null
    let observer: ResizeObserver | null = null
    let isMounted = true

    function updateArrows() {
      if (!container) return
      const position = container.scrollLeft
      const maximum = container.scrollWidth - container.clientWidth
      setBisaKeKiri(position > 2)
      setBisaKeKanan(position < maximum - 2)
    }

    function handleScroll() {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        updateArrows()
        frameId = null
      })
    }

    queueMicrotask(() => {
      if (!isMounted) return
      updateArrows()
      container.addEventListener('scroll', handleScroll, { passive: true })
      observer = new ResizeObserver(updateArrows)
      observer.observe(container)
    })

    return () => {
      isMounted = false
      container.removeEventListener('scroll', handleScroll)
      observer?.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div className={classNames('relative w-full h-auto', className)} {...rootProps}>
      <div className="flex flex-col w-full h-auto dark:bg-[#17181A]">
        <div className="flex flex-col w-full items-center text-center">
          <p
            className={classNames(
              'text-[24px] sm:text-[30px] md:text-[32px] lg:text-[44px] xl:text-[48px] font-medium text-[#195279]',
              'dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4]',
              'dark:to-[#AAAAAA]',
            )}
          >
            {t('home.certificate.title')}
          </p>
          <p
            className={classNames(
              'text-[14px] sm:text-[16px] md:text-[18px] lg:text-2xl xl:text-[22px] font-normal tracking-wide',
              'text-[#1DC457] dark:text-[#6A6A6A] sm:mt-2 lg:mt-4',
            )}
          >
            {t('home.certificate.subtitle')}
          </p>
        </div>
        <div className="relative w-full h-auto">
          <div
            className={classNames(
              'hidden lg:flex absolute w-32 h-full bg-gradient-to-r from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60%',
              'dark:from-[#17181A] dark:to-[#17181A]/0 left-0 z-20 pointer-events-none',
            )}
          />
          <div
            className={classNames(
              'hidden lg:flex absolute w-32 h-full bg-gradient-to-l from-[#FAFAFA] from-0% to-[#FAFAFA]/0 to-60%',
              'dark:from-[#17181A] dark:to-[#17181A]/0 right-0 z-20 pointer-events-none',
            )}
          />
          <Transition
            enterActiveClass="duration-300 ease-out"
            enterFromClass="opacity-0 scale-75 -translate-x-3"
            leaveActiveClass="duration-200 ease-in"
            leaveToClass="opacity-0 scale-75 -translate-x-3"
          >
            {bisaKeKiri ? (
              <button
                key="shown"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll left"
                className={classNames(
                  'hidden lg:flex absolute left-2 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 p-2 items-center',
                  'justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border border-[#E5E7EB]',
                  'dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279] hover:text-white',
                  'dark:hover:bg-[#3A3B3D] transition-all duration-200',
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
            {bisaKeKanan ? (
              <button
                key="shown"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll right"
                className={classNames(
                  'hidden lg:flex absolute right-2 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 p-2',
                  'items-center justify-center rounded-full bg-white dark:bg-[#2A2B2D] shadow-md border',
                  'border-[#E5E7EB] dark:border-[#3A3B3D] text-[#195279] dark:text-[#D4D4D4] hover:bg-[#195279]',
                  'hover:text-white dark:hover:bg-[#3A3B3D] transition-all duration-200',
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
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            ) : null}
          </Transition>
          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            className={classNames(
              'relative hidden lg:flex flex-row w-full space-x-6 mt-16 overflow-x-auto snap-x snap-mandatory pl-10',
              'pr-10 xl:pl-16 xl:pr-16',
              styles.hideScrollbar,
              'cursor-grab',
            )}
          >
            {localizedCertificates.map((cert, index) => (
              <CertCard
                key={index}
                imageCertLogo={cert.logo}
                TitleBefore={cert.titleBefore}
                subtitleBefore={cert.subtitleBefore}
                textPosition={cert.textPosition}
                TitleAfter={cert.titleAfter}
                CertNumber={cert.certNumber}
                BodyText={cert.description}
              />
            ))}
          </div>
        </div>
        <MobileCert certificates={localizedCertificates} />
      </div>
    </div>
  )
}
