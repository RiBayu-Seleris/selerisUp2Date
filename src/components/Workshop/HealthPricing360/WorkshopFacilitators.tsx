import type { ComponentPropsWithRef } from 'react'
import { useHpModules } from '@/composables/useHpModules'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { pickText } from '@/utils/workshopText'
import FacilitatorCoverflow from './FacilitatorCoverflow'
import FacilitatorGlassCard from './FacilitatorGlassCard'
import type { FacilitatorCardPerson } from './FacilitatorGlassCard'
import styles from './WorkshopFacilitators.module.css'

export interface WorkshopFacilitatorsProps extends ComponentPropsWithRef<'div'> {
  workshop: Workshop
}

const NS = 'workshop.healthpricing360'
const COVERFLOW_FROM = 5

const VARIANT_GRIDS = {
  wide: 'grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5',
  column: 'grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5',
  compact: 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4',
}

function variantFor(count: number) {
  if (count >= COVERFLOW_FROM) return 'coverflow'
  if (count === 1) return 'feature'
  if (count === 2) return 'wide'
  if (count === 3) return 'column'
  return 'compact'
}

export default function WorkshopFacilitators(props: WorkshopFacilitatorsProps) {
  const { workshop, className, ...attributes } = props
  const { t, locale } = useI18n()
  const hpModules = useHpModules(workshop)

  const titleOf = (moduleNumber: number) => hpModules.find((module) => module.number === moduleNumber)?.title || ''

  const dayOf = (moduleNumber: number) =>
    workshop.agenda.find((day) => day.sessions.some((session) => session.module === moduleNumber))?.day ?? 1

  const people: FacilitatorCardPerson[] = workshop.facilitators.map((person) => ({
    ...person,
    role: pickText(person.role, locale),
    organization: pickText(person.organization, locale),
    initials: String(person.name || '')
      .replace(/^(dr|drg|prof|ir)\.?\s+/i, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join(''),
    bioText: person.bio?.[locale] || person.bio?.id || '',
    moduleChips: (person.modules || []).map((moduleNumber) => ({
      number: String(moduleNumber).padStart(2, '0'),
      day: dayOf(moduleNumber),
      title: titleOf(moduleNumber),
    })),
  }))
  const variant = variantFor(people.length)

  return (
    <div className={classNames(className) || undefined} {...attributes}>
      <div
        className={classNames(
          styles.fgPanel,
          'relative isolate overflow-hidden rounded-[28px] md:rounded-[36px]',
          'px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12',
        )}
      >
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 -left-[8%] -top-[25%] w-[45%] aspect-square rounded-full bg-[#1AB24F]/30 blur-[110px]',
          )}
        />
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 -right-[10%] -bottom-[30%] w-[50%] aspect-square rounded-full bg-[#0071E7]/35 blur-[120px]',
          )}
        />
        <div
          aria-hidden="true"
          className="absolute -z-10 left-[40%] top-[30%] w-[25%] aspect-square rounded-full bg-[#4AA8FF]/15 blur-[90px]"
        />
        <div aria-hidden="true" className={classNames(styles.fgGrid, 'absolute inset-0 -z-10')} />

        <h3
          className={classNames(
            'text-[20px] sm:text-[24px] font-[700] tracking-[-0.01em] text-white',
            variant === 'coverflow' ? 'text-center' : '',
          )}
        >
          {t(`${NS}.facilitators.title`)}
        </h3>

        {people.length ? (
          <div className="mt-6 sm:mt-8">
            {variant === 'coverflow' ? (
              <FacilitatorCoverflow people={people} />
            ) : variant === 'feature' ? (
              <FacilitatorGlassCard person={people[0]} variant="feature" index={0} />
            ) : (
              <ul key={variant} className={VARIANT_GRIDS[variant]}>
                {people.map((person, index) => (
                  <li key={person.name}>
                    <FacilitatorGlassCard person={person} variant={variant} index={index} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="mt-8">
            <div className="mx-auto grid max-w-[560px] grid-cols-3 gap-3 sm:gap-5" aria-hidden="true">
              {[1, 2, 3].map((placeholder) => (
                <div
                  key={placeholder}
                  className={classNames(
                    'relative aspect-[4/5] rounded-[20px] border border-white/15 bg-white/[0.05] backdrop-blur-xl',
                  )}
                >
                  <span className="absolute left-2.5 top-2.5 w-4 h-4 rounded-tl-[8px] border-l-2 border-t-2 border-white/40" />
                  <span
                    className={classNames(
                      'absolute right-2.5 top-2.5 w-4 h-4 rounded-tr-[8px] border-r-2 border-t-2 border-white/40',
                    )}
                  />
                  <span
                    className={classNames(
                      'absolute bottom-2.5 left-2.5 w-4 h-4 rounded-bl-[8px] border-b-2 border-l-2 border-white/40',
                    )}
                  />
                  <span
                    className={classNames(
                      'absolute bottom-2.5 right-2.5 w-4 h-4 rounded-br-[8px] border-b-2 border-r-2 border-white/40',
                    )}
                  />
                  <svg
                    viewBox="0 0 24 24"
                    className="absolute left-1/2 top-1/2 w-1/3 h-1/3 -translate-x-1/2 -translate-y-1/2 text-white/25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  >
                    <circle cx="12" cy="8.5" r="3.5" />
                    <path d="M5 20c1.2-3.5 3.8-5.5 7-5.5s5.8 2 7 5.5" />
                  </svg>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-[15px] sm:text-[16px] font-[500] text-white/70">
              {t(`${NS}.facilitators.tba`)}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
