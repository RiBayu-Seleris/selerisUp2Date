import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties, PointerEvent } from 'react'
import { kemenkesLogos, supportedLists } from '@/Data/SupportedLists'
import { useI18n } from '@/i18n'
import { useLocalizedList } from '@/utils/i18nList'
import { classNames } from '@/utils/classNames'
import styles from './Supported.module.css'

export interface SupportedProps extends ComponentPropsWithRef<'div'> {}

const SUPPORTED_FIELDS = ['title', 'numberLabel', 'name'] as const

export default function Supported(props: SupportedProps) {
  const { className, style, ...rootProps } = props
  const { t } = useI18n()
  const localizedSupported = useLocalizedList('supported', supportedLists, SUPPORTED_FIELDS)
  const [viewportWidth, setViewportWidth] = useState<string>()
  const activeShines = useRef(new Set<Animation>())
  const statementDescription = t('supported.0.description', {
    product: '{product}',
    classification: '{classification}',
  })
    .split(/(\{product\}|\{classification\})/)
    .map((part, index) =>
      part === '{product}' || part === '{classification}' ? (
        <strong key={index} className="font-semibold text-[#124365] dark:text-[#FAFAFA]">
          {t(part === '{product}' ? 'supported.0.product' : 'supported.0.classification')}
        </strong>
      ) : (
        part
      ),
    )

  function playStatementShine({ currentTarget, pointerType }: PointerEvent<HTMLElement>) {
    if (
      pointerType === 'touch' ||
      !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
    ) {
      return
    }

    const band = currentTarget.querySelector(`.${styles.statementShineBand}`)
    if (!band || band.getAnimations().length) return

    const animation = band.animate({ transform: ['translateX(-100%)', 'translateX(100%)'] }, 1000)
    const animations = activeShines.current
    animations.add(animation)
    const removeAnimation = () => animations.delete(animation)
    void animation.finished.then(removeAnimation, removeAnimation)
  }

  useEffect(() => {
    const animations = activeShines.current
    const viewportObserver = new ResizeObserver(([viewport]) => {
      setViewportWidth(`${viewport.contentRect.width}px`)
    })
    viewportObserver.observe(document.documentElement)
    return () => {
      viewportObserver.disconnect()
      for (const animation of animations) animation.cancel()
      animations.clear()
    }
  }, [])

  return (
    <div
      className={classNames(
        styles.statementLayout,
        'relative z-10 mx-auto max-w-[1440px] font-poppins lg:px-6 xl:px-8',
        className,
      )}
      style={
        {
          '--statement-viewport-width': viewportWidth,
          ...style,
        } as CSSProperties
      }
      {...rootProps}
    >
      <header className="mb-6 flex flex-col items-center text-center sm:mb-8 lg:mb-12">
        <h2
          className={classNames(
            'text-[24px] font-medium text-[#195279] sm:text-[30px] md:text-[32px] lg:text-[44px] xl:text-[48px]',
            'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] dark:bg-clip-text',
            'dark:text-transparent',
          )}
        >
          {t('home.supported.title')}
        </h2>
        <p
          className={classNames(
            'text-[14px] font-normal tracking-wide text-[#1DC457] sm:mt-2 sm:text-[16px] md:text-[18px] lg:mt-4',
            'lg:text-2xl xl:text-[22px] dark:text-[#6A6A6A]',
          )}
        >
          {t('home.supported.subtitle')}
        </p>
      </header>
      <div
        className={classNames(
          'relative isolate grid auto-rows-fr grid-cols-1 gap-6 md:gap-8 lg:auto-rows-auto lg:grid-cols-2 lg:gap-x-10',
          'lg:gap-y-0 xl:gap-x-12',
        )}
      >
        {localizedSupported.map((card) => (
          <article
            key={card.id}
            aria-labelledby={`${card.id}-title`}
            className={classNames(
              styles.animatedBorderWrapper,
              'relative grid min-w-0 rounded-[22px] p-[1px] lg:row-span-5 lg:grid-rows-subgrid xl:rounded-[28px]',
              'dark:rounded-xl',
            )}
            onPointerEnter={playStatementShine}
          >
            <div
              className={classNames(
                { 'justify-center md:justify-start': card.id === 'idak-statement' },
                styles.statementCard,
                'relative isolate flex min-w-0 flex-col items-center rounded-[21px] bg-white px-3 py-5 text-center',
                'text-[#124365] sm:px-6 sm:py-6 lg:row-span-5 lg:grid lg:grid-cols-1 lg:grid-rows-subgrid',
                'lg:items-start lg:justify-items-center xl:rounded-[27px] dark:rounded-xl dark:bg-[#17181A]',
                'dark:text-[#FAFAFA]',
              )}
            >
              <span className={styles.statementShine} aria-hidden="true">
                <span className={styles.statementShineBand} />
              </span>
              <h3
                id={`${card.id}-title`}
                className={classNames(
                  styles.statementDivider,
                  'flex w-full items-center gap-2 text-xl font-semibold leading-tight tracking-tight sm:gap-4',
                  'sm:text-[22px] lg:self-center lg:text-[26px] dark:bg-gradient-to-br dark:from-[#FAFAFA]',
                  'dark:via-[#D4D4D4] dark:to-[#AAAAAA] dark:bg-clip-text dark:text-transparent',
                )}
              >
                <span>{card.title}</span>
              </h3>
              <div className="mt-3 w-full sm:mt-4">
                <img
                  src={kemenkesLogos.light}
                  alt={t('supported.0.name')}
                  width="1280"
                  height="579"
                  className="h-[76px] w-full object-contain sm:h-[96px] dark:hidden"
                />
                <img
                  src={kemenkesLogos.dark}
                  alt={t('supported.0.name')}
                  width="1362"
                  height="617"
                  className="hidden h-[76px] w-full object-contain sm:h-[96px] dark:block"
                />
              </div>
              <p
                className={classNames(
                  'mt-3 flex w-full max-w-xs items-stretch rounded-full border border-[#5CC4B6] text-[13px]',
                  'leading-tight lg:text-sm dark:border-[#FAFAFA]/30',
                )}
              >
                <span
                  className={classNames(
                    'flex items-center justify-center rounded-s-full bg-[#D3F2EC] px-1.5 py-1.5 font-medium',
                    'text-[#085A53] sm:px-3 dark:bg-[#323232] dark:text-[#FAFAFA]',
                  )}
                >
                  {card.numberLabel}
                </span>
                <span
                  className={classNames(
                    'shrink-0 grow self-center whitespace-nowrap px-1.5 py-1.5 font-semibold tabular-nums',
                    'sm:px-3',
                  )}
                >
                  {card.certificate_number}
                </span>
              </p>
              <p
                className={classNames(
                  styles.statementDivider,
                  'mt-4 flex w-full items-center gap-2 text-sm font-medium leading-snug sm:mt-5 sm:gap-4',
                  'lg:self-center lg:text-base',
                )}
              >
                <span>{card.name}</span>
              </p>
              {card.id === 'official-statement' ? (
                <p
                  className={classNames(
                    'mt-3 max-w-[52ch] text-sm font-normal leading-[1.55] text-[#344F62] sm:mt-4 lg:text-[15px]',
                    'dark:text-[#AEA9B1]',
                  )}
                >
                  {statementDescription}
                </p>
              ) : (
                <div className="flex w-full flex-col items-center">
                  <p
                    className={classNames(
                      'mt-3 text-sm font-medium leading-snug text-[#636363] sm:mt-4 lg:text-base',
                      'dark:text-[#D4D4D4]',
                    )}
                  >
                    {t('supported.1.company')}
                  </p>
                  <p
                    className={classNames(
                      'mt-3 w-fit max-w-full rounded-full border border-[#5CC4B6] bg-[#EEF9F6] px-4 py-2 text-sm',
                      'font-semibold leading-snug text-[#00696A] lg:text-base dark:border-[#FAFAFA]/30',
                      'dark:bg-[#323232] dark:text-[#FAFAFA]',
                    )}
                  >
                    {t('supported.1.category')}
                  </p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
