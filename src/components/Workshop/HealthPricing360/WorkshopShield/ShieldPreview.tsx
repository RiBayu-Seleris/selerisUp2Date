import type { ComponentPropsWithRef } from 'react'
import shieldMark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from '../WorkshopShield.module.css'

interface ShieldVisual {
  index: number
  image: string | null
  alt: string
}

export interface ShieldPreviewProps extends ComponentPropsWithRef<'div'> {
  active: number
  imageVisuals: ShieldVisual[]
  flowIndex: number
}

const NS = 'workshop.healthpricing360.shield'

export default function ShieldPreview(props: ShieldPreviewProps) {
  const { active, imageVisuals, flowIndex, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames('lg:col-span-7', className)} {...attributes}>
      <div
        className={classNames(
          'relative flex h-full min-h-[440px] sm:min-h-[500px] flex-col overflow-hidden rounded-[24px] border',
          'border-white/10 bg-[#050E1E]/70 backdrop-blur-xl',
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[11px] sm:text-[12px] text-white/45">shield.seleris.ai</span>
          </div>
          <span
            className={classNames(
              'rounded-md border border-[#4AA8FF]/30 bg-[#4AA8FF]/10 px-2 py-0.5 font-mono text-[10px] font-[600]',
              'uppercase tracking-[0.12em] text-[#9CCBFF]',
            )}
          >
            {t(`${NS}.previewLabel`)}
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center p-5 sm:p-8">
          <div
            aria-hidden="true"
            className={classNames(
              'absolute left-1/2 top-1/2 w-[70%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full',
              'bg-[#0071E7]/20 blur-[80px]',
            )}
          />
          <div className={classNames(styles.shStack, 'relative grid w-full place-items-center')}>
            {imageVisuals.map((visual) => (
              <div
                key={visual.index}
                className={classNames(styles.shVisual, 'relative flex w-full items-end justify-center', {
                  [styles.isActive]: active === visual.index,
                })}
              >
                <img
                  src={visual.image ?? undefined}
                  alt={visual.alt}
                  width="606"
                  height="808"
                  loading="lazy"
                  className={classNames(styles.shPhone, 'relative w-[240px] sm:w-[290px] xl:w-[310px] h-auto')}
                />
                <span
                  className={classNames(
                    'absolute left-0 sm:left-4 top-4 rounded-full border border-white/15 bg-white/10 px-3 py-1.5',
                    'font-mono text-[10.5px] font-[600] uppercase tracking-[0.12em] text-white/80 backdrop-blur-md',
                  )}
                >
                  {t(`${NS}.stepLabel`, { n: visual.index + 1 })}
                </span>
              </div>
            ))}

            {flowIndex !== -1 ? (
              <div
                className={classNames(styles.shVisual, 'relative flex w-full max-w-[460px] flex-col items-center', {
                  [styles.isActive]: active === flowIndex,
                })}
              >
                <span
                  className={classNames(
                    'self-start mb-5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono',
                    'text-[10.5px] font-[600] uppercase tracking-[0.12em] text-white/80',
                  )}
                >
                  {t(`${NS}.stepLabel`, { n: flowIndex + 1 })}
                </span>
                <div className="grid w-full grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#4AA8FF]/35 bg-[#4AA8FF]/10 p-3.5 sm:p-4">
                    <img src={shieldMark} alt="" width="18" height="18" className="w-[18px] h-[18px] object-contain" />
                    <p className="mt-2 text-[12.5px] sm:text-[13.5px] font-[600] leading-snug">
                      {t(`${NS}.flow.input`)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-3.5 sm:p-4">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-[18px] h-[18px] text-[#3DDC84]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 7c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5S5 8.4 5 7Z" />
                      <path d="M5 7v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V7" />
                      <path d="M5 12v5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-5" />
                    </svg>
                    <p className="mt-2 text-[12.5px] sm:text-[13.5px] font-[600] leading-snug">
                      {t(`${NS}.flow.data`)}
                    </p>
                  </div>
                </div>

                <svg
                  viewBox="0 0 200 40"
                  className="w-1/2 h-10 text-white/30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M10 0v10a10 10 0 0 0 10 10h70a10 10 0 0 1 10 10v10" />
                  <path d="M190 0v10a10 10 0 0 1-10 10h-70a10 10 0 0 0-10 10v10" />
                </svg>

                <div className="w-full rounded-2xl border border-white/15 bg-white/[0.08] px-4 py-4 text-center">
                  <p className="text-[14px] sm:text-[15px] font-[700]">{t(`${NS}.flow.model`)}</p>
                </div>

                <span aria-hidden="true" className="h-6 w-px bg-white/25" />

                <span
                  className={classNames(
                    'inline-flex items-center gap-2 rounded-full border border-[#FCD34D]/35 bg-[#FCD34D]/10 px-3.5',
                    'py-1.5 text-[12px] sm:text-[12.5px] font-[600] text-[#FDE68A]',
                  )}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3 5 6v5.5c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V6l-7-3Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  {` ${t(`${NS}.flow.gate`)}`}
                </span>

                <span aria-hidden="true" className="h-6 w-px bg-white/25" />

                <div className="w-full rounded-2xl bg-[#3DDC84] px-4 py-4 text-center text-[#041B12]">
                  <p className="text-[14px] sm:text-[15px] font-[700]">{t(`${NS}.flow.output`)}</p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
