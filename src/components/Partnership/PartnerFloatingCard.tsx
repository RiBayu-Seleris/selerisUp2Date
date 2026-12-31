import type { ComponentPropsWithRef, CSSProperties } from 'react'
import type { IconComponent } from '@/components/icons/iconTypes'
import { toPercentX, toPercentY } from '@/components/Partnership/ecosystemLayout'
import type { Point } from '@/components/Partnership/roundedDiamond'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './PartnerFloatingCard.module.css'

export interface PartnerFloatingCardProps extends ComponentPropsWithRef<'div'> {
  pathKey: string
  icon: IconComponent
  anchor: Point
  placement?: string
  revealDelay?: number
  swayDelay?: number
  isWide?: boolean
  onActivate?: () => void
  onDeactivate?: () => void
}

export default function PartnerFloatingCard(props: PartnerFloatingCardProps) {
  const {
    pathKey,
    icon: Icon,
    anchor,
    placement = 'above',
    revealDelay = 0,
    swayDelay = 0,
    isWide = false,
    onActivate,
    onDeactivate,
    style,
    className,
    ...attributes
  } = props
  const { t } = useI18n()
  const isAbove = placement === 'above'
  const anchorStyle = { left: toPercentX(anchor.x), top: toPercentY(anchor.y) }
  const revealStyle = { '--reveal-delay': `${revealDelay}ms` } as CSSProperties
  const swayStyle = { animationDelay: `${swayDelay}s` }

  return (
    <div
      className={classNames('absolute -translate-x-1/2', isAbove ? '-translate-y-full' : '', className)}
      style={{ ...anchorStyle, ...style }}
      {...attributes}
    >
      <div className={classNames(styles.cardReveal, isAbove ? 'origin-bottom' : 'origin-top')} style={revealStyle}>
        <div
          className={classNames(styles.cardSway, [
            isAbove ? 'origin-bottom' : 'origin-top',
            isAbove ? 'card-sway-above' : styles.cardSwayBelow,
          ])}
          style={swayStyle}
        >
          <div
            className={classNames(styles.cardBody, 'pointer-events-auto relative pb-[7px]', [
              isAbove ? 'origin-bottom' : 'origin-top',
              isWide
                ? 'w-[clamp(92px,27cqw,112px)] sm:w-[clamp(212px,34cqw,290px)]'
                : 'w-[clamp(92px,27cqw,112px)] sm:w-[clamp(200px,32cqw,272px)]',
            ])}
            onPointerEnter={onActivate}
            onPointerLeave={onDeactivate}
          >
            <span
              className={classNames(
                styles.cardDepth,
                'absolute inset-x-[3px] bottom-0 top-[10px] rounded-[clamp(12px,2cqw,18px)] bg-gradient-to-r',
                'from-[#2FBF65] via-[#6EE29A] to-[#27B35B] dark:from-[#0F6E35] dark:via-[#1FA957]',
                'dark:to-[#0D6431]',
              )}
              aria-hidden="true"
            />
            <div
              className={classNames(
                'relative flex flex-col items-center gap-1.5 rounded-[clamp(12px,2cqw,18px)] border',
                'border-white bg-gradient-to-br from-white via-[#F8FCFC] to-[#E6F3F1] px-2 py-2.5 text-center',
                'shadow-sm ring-1 ring-[#0E2741]/[0.05] sm:flex-row sm:gap-[clamp(9px,1.5cqw,13px)]',
                'sm:px-[clamp(10px,1.7cqw,15px)] sm:py-[clamp(9px,1.6cqw,14px)] sm:text-left',
                'dark:border-white/10 dark:from-[#26302F] dark:via-[#202A29] dark:to-[#1B2423] dark:ring-0',
              )}
            >
              <span
                className={classNames(
                  'relative grid h-[clamp(30px,6.8cqw,56px)] w-[clamp(30px,6.8cqw,56px)] shrink-0',
                  'place-items-center rounded-full bg-gradient-to-b from-[#EEFBF3] to-[#CDEFDA]',
                  'text-[#15A04A] shadow-[inset_0_-2px_4px_rgba(22,163,74,0.16)] ring-[1.5px] ring-white',
                  'dark:from-[#1E3B2B] dark:to-[#163024] dark:text-[#4ADE80] dark:ring-white/10',
                )}
                aria-hidden="true"
              >
                <span className="h-[54%] w-[54%]">
                  <Icon />
                </span>
              </span>
              <span className="flex min-w-0 flex-col">
                <span
                  className={classNames(
                    'text-[length:clamp(11px,3.3cqw,13px)] font-semibold leading-tight text-[#0E2741]',
                    'sm:whitespace-nowrap sm:text-[length:clamp(12.5px,2.2cqw,17.5px)] dark:text-[#F1F5F4]',
                  )}
                >
                  {t(`partnershipPage.paths.items.${pathKey}.title`)}
                </span>
                <span
                  className={classNames(
                    'mt-[0.3em] hidden text-[length:clamp(11px,1.7cqw,13.5px)] leading-snug text-[#465766]',
                    'sm:block dark:text-[#A9B5B9]',
                  )}
                >
                  {t(`partnershipPage.paths.items.${pathKey}.tagline`)}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
