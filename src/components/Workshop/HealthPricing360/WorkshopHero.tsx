import type { ComponentPropsWithRef } from 'react'
import shieldMark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import { useContentReady } from '@/components/Products/Shield/useContentReady'
import { useHpDays } from '@/composables/useHpDays'
import { useHpModules } from '@/composables/useHpModules'
import { useWorkshopContent } from '@/composables/useWorkshopContent'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { scrollToSection } from '@/utils/scrollToSection'
import { pickText } from '@/utils/workshopText'
import CurriculumDial from './CurriculumDial'
import HeroBreadcrumb from './WorkshopHero/HeroBreadcrumb'
import HeroFacts from './WorkshopHero/HeroFacts'
import { useOpenRegistration } from './registrationContext'
import styles from './WorkshopHero.module.css'

export interface WorkshopHeroProps extends ComponentPropsWithRef<'section'> {
  workshop: Workshop
}

const NS = 'workshop.healthpricing360'

const PILL_ICONS = [
  [
    'M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-11Z',
    'M8 3.5V8M16 3.5V8M4 11h16',
  ],
  ['m12 3 9 4.5-9 4.5-9-4.5L12 3Z', 'm3 12 9 4.5 9-4.5', 'm3 16.5 9 4.5 9-4.5'],
  ['M12 3 5 6v5.5c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V6l-7-3Z', 'm9 12 2 2 4-4'],
  ['M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z', 'M8.5 13.9 7 21l5-3 5 3-1.5-7.1'],
]

export default function WorkshopHero(props: WorkshopHeroProps) {
  const { workshop, className, ...attributes } = props
  const { t, tm, rt, locale } = useI18n()
  const openRegistration = useOpenRegistration()
  const hpModules = useHpModules(workshop)
  const hpDays = useHpDays(workshop)
  const content = useWorkshopContent(workshop)
  const ready = useContentReady()

  const modules = hpModules.map((module, index, list) => ({
    day: module.day ?? (index < list.length / 2 ? 1 : 2),
    title: module.title,
    scope: module.scope,
  }))
  const days = ['#3DDC84', '#4AA8FF'].map((color, index) => ({ color, title: hpDays.title(index + 1) }))
  const subtitle = pickText(workshop.subtitle, locale) || t(`${NS}.hero.subtitle`)
  const fromSentris = (workshop.highlights || []).map((item) => pickText(item, locale)).filter(Boolean)
  const labels = fromSentris.length ? fromSentris : tm<string[]>(`${NS}.hero.pills`).map((message) => rt(message))
  const pills = labels.map((label, index) => ({
    label,
    icon: PILL_ICONS[index % PILL_ICONS.length],
    blue: index === 2,
  }))

  return (
    <section
      className={classNames('relative w-full px-4 sm:px-8 xls:px-8 pt-[92px] md:pt-[100px] xl:pt-[108px]', className)}
      {...attributes}
    >
      <HeroBreadcrumb workshopName={workshop.name} />

      <div
        className={classNames(
          { [styles.isReady]: ready },
          styles.hpHero,
          'relative isolate overflow-hidden rounded-[24px] md:rounded-[32px] text-white',
        )}
      >
        <div aria-hidden="true" className={classNames(styles.hpHeroGrid, 'absolute inset-0 -z-10')} />
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 left-[18%] -top-[30%] w-[48%] aspect-square rounded-full bg-[#1AB24F]/20',
            'blur-[120px]',
          )}
        />
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 -right-[8%] -bottom-[35%] w-[52%] aspect-square rounded-full',
            'bg-[#0071E7]/25 blur-[130px]',
          )}
        />

        <div
          className={classNames(
            'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 px-6 pt-8 pb-8 sm:px-10 sm:pt-12',
            'lg:px-12 lg:pt-12 xl:px-16 xl:pt-14',
          )}
        >
          <div className="lg:col-span-7 flex flex-col items-start">
            <span
              className={classNames(
                styles.hpRise,
                'inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border',
                'border-white/15 bg-white/[0.06] py-1.5 pl-1.5 pr-3.5 backdrop-blur-md',
              )}
            >
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <img src={shieldMark} alt="" width="16" height="16" className="w-4 h-4 object-contain" />
              </span>
              <span className="text-[12px] sm:text-[12.5px] font-[600] text-white/90">
                {content.text('label', `${NS}.hero.eyebrow`)}
              </span>
              {workshop.registration.isOpen ? (
                <span
                  className={classNames(
                    'inline-flex items-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] font-[600]',
                    'uppercase tracking-[0.12em] text-[#3DDC84]',
                  )}
                >
                  <span className="relative flex w-2 h-2">
                    <span className={classNames(styles.hpPing, 'absolute inset-0 rounded-full bg-[#3DDC84]')} />
                    <span className="relative w-2 h-2 rounded-full bg-[#3DDC84]" />
                  </span>{' '}
                  {t(`${NS}.hero.status`)}
                </span>
              ) : null}
            </span>

            <h1
              className={classNames(styles.hpRise, 'mt-6 sm:mt-7 font-[700] leading-[0.95] tracking-[-0.03em]')}
              style={{ animationDelay: '80ms' }}
            >
              <span className="block text-[30px] sm:text-[48px] lg:text-[52px] xl:text-[64px] 2xls:text-[72px]">
                HEALTHPRICING
              </span>
              <span className="mt-2 sm:mt-3 flex flex-wrap items-end gap-x-4 gap-y-2 sm:gap-x-5">
                <span
                  className={classNames(
                    styles.hpGradientText,
                    'text-[56px] sm:text-[88px] lg:text-[92px] xl:text-[112px] 2xls:text-[124px] leading-[0.85]',
                  )}
                >
                  360°
                </span>
                <span
                  className={classNames(
                    'pb-1 sm:pb-2 xl:pb-3 font-mono text-[10.5px] sm:text-[12px] xl:text-[13px] font-[600]',
                    'uppercase tracking-[0.16em] leading-[1.6] text-[#9BE8B8]',
                  )}
                >
                  {subtitle}
                </span>
              </span>
            </h1>

            <p
              className={classNames(
                styles.hpRise,
                'mt-6 sm:mt-7 max-w-[600px] text-[18px] sm:text-[22px] xl:text-[24px] font-[500]',
                'leading-[1.35] tracking-[-0.01em] text-white',
              )}
              style={{ animationDelay: '160ms' }}
            >
              {content.text('headline', `${NS}.hero.headline`)}
            </p>

            <p
              className={classNames(
                styles.hpRise,
                'mt-4 max-w-[580px] text-[14px] sm:text-[16px] leading-[1.7] text-white/70',
              )}
              style={{ animationDelay: '220ms' }}
            >
              {content.text('summary', `${NS}.hero.lead`)}
            </p>

            <ul className={classNames(styles.hpRise, 'mt-6 flex flex-wrap gap-2')} style={{ animationDelay: '260ms' }}>
              {pills.map((pill) => (
                <li
                  key={pill.label}
                  className={classNames(
                    'inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.06] px-3',
                    'py-2 text-[12px] sm:text-[12.5px] font-[600] text-white/85',
                  )}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={classNames('w-4 h-4', pill.blue ? 'text-[#4AA8FF]' : 'text-[#3DDC84]')}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {pill.icon.map((path, index) => (
                      <path key={index} d={path} />
                    ))}
                  </svg>{' '}
                  {pill.label}
                </li>
              ))}
            </ul>

            <div
              className={classNames(styles.hpRise, 'mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto')}
              style={{ animationDelay: '300ms' }}
            >
              <button
                type="button"
                className={classNames(
                  'group inline-flex h-12 sm:h-[52px] items-center justify-center gap-2 rounded-2xl',
                  'bg-[#1AB24F] px-6 sm:px-7 text-[15px] font-[600] text-white',
                  'shadow-[0_12px_32px_-12px_rgba(26,178,79,0.9)] transition-all hover:bg-[#16A046]',
                  'active:scale-[0.98]',
                )}
                onClick={() => openRegistration()}
              >
                {t(`${NS}.hero.ctaPrimary`)}{' '}
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <button
                type="button"
                className={classNames(
                  'group inline-flex h-12 sm:h-[52px] items-center justify-center gap-2 rounded-2xl border',
                  'border-white/20 bg-white/[0.04] px-6 sm:px-7 text-[15px] font-[600] text-white',
                  'transition-colors hover:bg-white/10',
                )}
                onClick={() => scrollToSection('kurikulum')}
              >
                {t(`${NS}.hero.ctaSecondary`)}{' '}
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 text-[#3DDC84] transition-transform duration-200 group-hover:translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </div>

          <div
            className={classNames(styles.hpRise, 'lg:col-span-5 flex flex-col items-center justify-center')}
            style={{ animationDelay: '200ms' }}
          >
            <CurriculumDial modules={modules} />
            <ul
              className={classNames(
                'mt-4 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-x-5 gap-y-1.5',
                'text-[12px] sm:text-[12.5px] text-white/70',
              )}
            >
              {days.map((day, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-2 h-2 mt-[5px] shrink-0 rounded-full" style={{ backgroundColor: day.color }} />
                  <span className="shrink-0 whitespace-nowrap font-[600] text-white/90">
                    {t(`${NS}.hero.dial.day`, { n: index + 1 })}
                  </span>{' '}
                  {day.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <HeroFacts workshop={workshop} />
      </div>
    </section>
  )
}
