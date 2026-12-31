import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './FacilitatorGlassCard.module.css'

interface FacilitatorModuleChip {
  number: string
  title: string
  day: number
}

export interface FacilitatorCardPerson {
  name: string
  role: string
  organization?: string
  photo?: string | null
  initials?: string
  credentials?: readonly string[]
  bioText?: string
  moduleChips?: readonly FacilitatorModuleChip[]
  linkedin?: string | null
}

type FacilitatorVariant = 'feature' | 'wide' | 'column' | 'compact' | 'cover'

export interface FacilitatorGlassCardProps extends ComponentPropsWithRef<'article'> {
  person: FacilitatorCardPerson
  variant?: FacilitatorVariant
  index?: number
}

const NS = 'workshop.healthpricing360'

const WINDOWS = [
  'bg-[linear-gradient(150deg,#0B2A4A_0%,#0E5A45_55%,#1AB24F_120%)]',
  'bg-[linear-gradient(150deg,#0A1B36_0%,#0A3F86_60%,#0071E7_125%)]',
  'bg-[linear-gradient(150deg,#0E4A3A_0%,#0B5E6B_50%,#0071E7_120%)]',
  'bg-[linear-gradient(150deg,#071427_0%,#0E4A3A_55%,#3DDC84_130%)]',
  'bg-[linear-gradient(150deg,#0059B8_0%,#0B5E8A_50%,#3DDC84_130%)]',
]

const WINDOW_SHAPES: Record<FacilitatorVariant, string> = {
  feature: 'aspect-[4/5]',
  wide: 'aspect-[16/11] sm:aspect-[4/5]',
  column: 'aspect-[16/11] sm:aspect-[4/5]',
  compact: 'aspect-[16/11] sm:aspect-square',
  cover: 'aspect-square',
}

const INITIALS_SIZES: Record<FacilitatorVariant, string> = {
  feature: 'text-[64px] sm:text-[88px]',
  wide: 'text-[48px] sm:text-[56px]',
  column: 'text-[52px] sm:text-[64px]',
  compact: 'text-[44px] sm:text-[52px]',
  cover: 'text-[48px] sm:text-[56px]',
}

const SHELLS: Record<FacilitatorVariant, string> = {
  feature: 'grid grid-cols-1 md:grid-cols-[minmax(0,340px)_1fr] gap-2 md:gap-8 p-3 md:p-4',
  wide: 'grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-5 p-3',
  column: 'flex flex-col p-3',
  compact: 'flex flex-col p-3',
  cover: 'flex flex-col p-3',
}

export default function FacilitatorGlassCard(props: FacilitatorGlassCardProps) {
  const { person, variant = 'column', index = 0, className, ...attributes } = props
  const { t } = useI18n()
  const captionOnPhoto = ['column', 'compact', 'cover'].includes(variant)

  return (
    <article className={classNames(styles.fgCard, 'group relative h-full rounded-[28px]', className)} {...attributes}>
      <div
        className={classNames(
          'relative h-full overflow-hidden rounded-[28px] bg-white/[0.055] backdrop-blur-xl',
          SHELLS[variant],
        )}
      >
        <span aria-hidden="true" className={styles.fgGlare} />

        <div
          className={classNames('fg-window relative overflow-hidden rounded-[20px]', [
            WINDOW_SHAPES[variant],
            WINDOWS[index % WINDOWS.length],
          ])}
        >
          {person.photo ? (
            <img
              src={person.photo}
              alt={person.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <>
              <span
                aria-hidden="true"
                className={classNames(
                  'absolute -left-[20%] -top-[15%] w-[70%] aspect-square rounded-full bg-[#3DDC84]/35 blur-[40px]',
                )}
              />
              <span
                aria-hidden="true"
                className={classNames(
                  'absolute -right-[25%] bottom-[5%] w-[75%] aspect-square rounded-full bg-[#4AA8FF]/35 blur-[45px]',
                )}
              />
              <span
                aria-hidden="true"
                className={classNames(
                  'absolute inset-0 flex items-center justify-center font-[700] tracking-[-0.04em] text-white/90',
                  [INITIALS_SIZES[variant], captionOnPhoto ? 'pb-[18%]' : ''],
                )}
              >
                {person.initials}
              </span>
            </>
          )}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/20"
          />
          <span
            aria-hidden="true"
            className={classNames(styles.fgCorner, styles.fgTl, 'left-3 top-3 border-l-2 border-t-2 rounded-tl-[10px]')}
          />
          <span
            aria-hidden="true"
            className={classNames(
              styles.fgCorner,
              styles.fgTr,
              'right-3 top-3 border-r-2 border-t-2 rounded-tr-[10px]',
            )}
          />
          <span
            aria-hidden="true"
            className={classNames(
              styles.fgCorner,
              styles.fgBl,
              'left-3 bottom-3 border-b-2 border-l-2 rounded-bl-[10px]',
            )}
          />
          <span
            aria-hidden="true"
            className={classNames(
              styles.fgCorner,
              styles.fgBr,
              'right-3 bottom-3 border-b-2 border-r-2 rounded-br-[10px]',
            )}
          />

          {captionOnPhoto ? (
            <div
              className={classNames(
                'absolute inset-x-3 bottom-3 rounded-2xl border border-white/25 bg-white/[0.12] px-4 py-3',
                'shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md',
              )}
            >
              <h4
                className={classNames(
                  'truncate font-[700] leading-tight text-white',
                  variant === 'compact' ? 'text-[15.5px]' : 'text-[17px]',
                )}
              >
                {person.name}
              </h4>
              <p className="mt-0.5 truncate text-[12.5px] text-white/75">
                {person.role}
                {person.organization ? ` · ${person.organization}` : null}
              </p>
            </div>
          ) : null}
        </div>

        <div
          className={classNames(
            'relative flex min-w-0 flex-1 flex-col',
            variant === 'feature'
              ? 'px-3 pb-4 pt-4 md:py-8 md:pl-0 md:pr-6'
              : variant === 'wide'
                ? 'px-2 pb-3 pt-3 sm:py-3 sm:pl-0 sm:pr-3'
                : 'px-2 pb-2 pt-4',
          )}
        >
          {!captionOnPhoto ? (
            <>
              <h4
                className={classNames(
                  'font-[700] leading-[1.2] tracking-[-0.015em] text-white',
                  variant === 'feature' ? 'text-[26px] sm:text-[34px]' : 'text-[20px] sm:text-[22px]',
                )}
              >
                {person.name}
              </h4>
              <p className="mt-1.5 text-[14px] sm:text-[15px] text-white/70">
                <span className="font-[600] text-white/90">{person.role}</span>
                {person.organization ? (
                  <>
                    <span className="text-white/30">{' · '}</span>
                    {person.organization}
                  </>
                ) : null}
              </p>
            </>
          ) : null}

          {person.credentials?.length ? (
            <ul className={classNames('flex flex-wrap gap-1.5', captionOnPhoto ? '' : 'mt-4')}>
              {person.credentials.map((credential) => (
                <li
                  key={credential}
                  className={classNames(
                    'rounded-lg border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[11.5px] font-[600]',
                    'text-white/85 backdrop-blur-sm',
                  )}
                >
                  {credential}
                </li>
              ))}
            </ul>
          ) : null}

          {person.bioText ? (
            <p
              className={classNames('mt-4 leading-[1.7] text-white/70', [
                variant === 'feature' ? 'text-[15px] sm:text-[16.5px] max-w-[620px]' : 'text-[14px]',
                variant === 'compact' ? 'line-clamp-3' : '',
              ])}
            >
              {person.bioText}
            </p>
          ) : null}

          {person.moduleChips?.length ? (
            <div className="mt-auto pt-5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[10.5px] font-[600] uppercase tracking-[0.12em] text-white/45">
                {t(`${NS}.facilitators.leads`)}
              </span>
              {person.moduleChips.map((chip) => (
                <span
                  key={chip.number}
                  title={chip.title}
                  className={classNames(
                    'rounded-md px-1.5 py-0.5 font-mono text-[11px] font-[700]',
                    chip.day === 1 ? 'bg-[#3DDC84]/15 text-[#3DDC84]' : 'bg-[#4AA8FF]/15 text-[#7DC0FF]',
                  )}
                >
                  {chip.number}
                </span>
              ))}
            </div>
          ) : null}

          {person.linkedin ? (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={classNames(
                'mt-4 inline-flex items-center gap-1.5 self-start text-[13.5px] font-[600] text-[#3DDC84]',
                'hover:underline',
              )}
            >
              {' LinkedIn '}
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
