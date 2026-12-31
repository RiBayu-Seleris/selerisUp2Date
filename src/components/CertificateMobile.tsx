import { useEffect, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import Transition from '@/components/motion/Transition'
import type { CertificateEntry } from '@/Data/CertData'
import { bersihkanHtml } from '@/utils/sanitizeHtml'
import { useCarousel } from '@/utils/carousel'
import { classNames } from '@/utils/classNames'
import styles from './CertificateMobile.module.css'

export interface CertificateMobileItem extends CertificateEntry {
  titleBefore: string
  subtitleBefore: string
  titleAfter: string
  description: string
  textPosition?: string
  subsubtitleBefore?: string | null
}

export interface CertificateMobileProps extends ComponentPropsWithRef<'div'> {
  certificates: readonly CertificateMobileItem[]
}

export default function CertificateMobile(props: CertificateMobileProps) {
  const { certificates, className, ...rootProps } = props
  const kartu = useCarousel()
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null)
  const [windowWidth, setWindowWidth] = useState(() => window.innerWidth)

  function handleFlip(index: number) {
    setFlippedIndex((currentIndex) => (currentIndex === index ? null : index))
  }

  useEffect(() => {
    function updateWidth() {
      setWindowWidth(window.innerWidth)
    }
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  function getShortText(fullText: string): string {
    const length = fullText.length
    let maxLength: number
    if (windowWidth >= 1024) maxLength = 140
    else if (windowWidth >= 768) maxLength = 140
    else if (windowWidth >= 640) maxLength = 140
    else maxLength = 100

    if (length > maxLength) {
      const cut = fullText.slice(0, maxLength).trim()
      return `${cut}<span class='text-[#1AB24F] font-semibold '>...read more</span>`
    }
    return fullText
  }

  return (
    <div className={classNames('relative lg:hidden w-full', className)} {...rootProps}>
      <Transition
        enterActiveClass="duration-300 ease-out"
        enterFromClass="opacity-0 scale-75 -translate-x-3"
        leaveActiveClass="duration-200 ease-in"
        leaveToClass="opacity-0 scale-75 -translate-x-3"
      >
        {kartu.bisaKeKiri ? (
          <button
            key="shown"
            onClick={() => kartu.geser('left')}
            aria-label="Scroll left"
            className={classNames(
              'flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 p-2 items-center justify-center',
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
            key="shown"
            onClick={() => kartu.geser('right')}
            aria-label="Scroll right"
            className={classNames(
              'flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 p-2 items-center justify-center',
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
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ) : null}
      </Transition>
      <div
        ref={kartu.pasangEl}
        className={classNames(
          'flex flex-row w-full h-auto gap-x-6 overflow-x-auto snap-x snap-mandatory',
          styles.hideScrollbar,
          'px-8 py-10',
        )}
      >
        {certificates.map((cert, index) => (
          <div
            key={index}
            className={classNames(
              styles.animatedBorderWrapper,
              'p-[1px] rounded-[20px] snap-center shrink-0 w-full h-[240px] sm:h-[200px] md:h-[240px] lg:h-[230px]',
              'mb-2',
            )}
          >
            <div
              className={classNames('cursor-pointer w-full h-full', styles.perspective, 'rounded-[20px]')}
              onClick={() => handleFlip(index)}
            >
              <div
                className={classNames(
                  'relative w-full h-full duration-700',
                  styles.transformStyle,
                  'preserve-3d',
                  flippedIndex === index ? styles.rotateY180 : '',
                )}
              >
                <div
                  className={classNames(
                    'flex flex-col space-y-2 md:space-y-3 absolute w-full h-full',
                    styles.backfaceHidden,
                    'bg-[#F9FAFB] dark:bg-[#1D1F23] rounded-[20px] bg-clip-padding backdrop-filter backdrop-blur-md',
                    'bg-opacity-60 shadow-md px-5 pt-6',
                  )}
                >
                  <div className="flex flex-col w-full h-auto text-[#195279] dark:text-[#FAFAFA]">
                    <div className="flex flex-col w-full h-auto">
                      <div className="flex flex-row w-full h-auto gap-x-4 mb-4">
                        <div className="flex w-[50px] h-[50px] md:w-[60px] md:h-[60px]">
                          <img
                            src={`/assets/images/certificate-icon/${cert.logo}`}
                            alt="CertLogo"
                            className="w-full h-full object-center object-contain"
                          />
                        </div>
                        <div
                          className={classNames(
                            'flex md:w-full h-auto items-start justify-center',
                            cert.subsubtitleBefore === null ? '' : 'space-y-1 flex-col',
                          )}
                        >
                          <p className="text-[14px] md:text-[20px] text-start font-normal">{cert.titleBefore}</p>
                          <p
                            className={classNames(
                              'text-[10px] sm:text-[12px] font-normal text-[#195279] dark:text-[#FAFAFAFA]',
                              'leading-normal',
                            )}
                          >
                            {cert.subtitleBefore}
                          </p>
                        </div>
                      </div>
                      <div className="flex w-full h-[50px] sm:h-[30px]">
                        <p className="text-[14px] sm:text-[14px] md:text-[18px] tracking-wide">{cert.certNumber}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-full h-auto">
                    <p
                      className="text-[12px] md:text-[16px] overflow-hidden"
                      dangerouslySetInnerHTML={{ __html: bersihkanHtml(getShortText(cert.description)) }}
                    />
                  </div>
                </div>
                <div
                  className={classNames(
                    'absolute w-full h-full py-5 px-5 sm:px-4 md:px-6',
                    styles.backfaceHidden,
                    styles.rotateY180,
                    'bg-[#F9FAFB] dark:bg-[#FAFAFA] rounded-[20px] bg-clip-padding backdrop-filter backdrop-blur-md',
                    'bg-opacity-60 border border-gray-100 shadow-md flex items-center',
                  )}
                >
                  <p
                    className={classNames(
                      'flex text-[12px] sm:text-[12px] md:text-[18px] leading-normal overflow-hidden justify-center',
                      'dark:text-[#3D3434]',
                    )}
                    dangerouslySetInnerHTML={{ __html: bersihkanHtml(cert.description) }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
