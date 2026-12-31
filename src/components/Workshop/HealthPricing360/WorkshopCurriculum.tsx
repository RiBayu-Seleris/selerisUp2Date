import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import TransitionGroup from '@/components/motion/TransitionGroup'
import { useHpDays } from '@/composables/useHpDays'
import { useHpModules } from '@/composables/useHpModules'
import { useWorkshopContent } from '@/composables/useWorkshopContent'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import CurriculumModuleDetail from './CurriculumModuleDetail'
import CurriculumGroup from './WorkshopCurriculum/CurriculumGroup'
import { buildCurriculumModules } from './WorkshopCurriculum/curriculumModules'
import WorkshopEyebrow from './WorkshopEyebrow'
import styles from './WorkshopCurriculum.module.css'

export interface WorkshopCurriculumProps extends ComponentPropsWithRef<'section'> {
  workshop: Workshop
}

interface PillPosition {
  x: number
  width: number
}

interface FilterOption {
  value: number
  label: string
  meta: number | string
}

const NS = 'workshop.healthpricing360'

export default function WorkshopCurriculum(props: WorkshopCurriculumProps) {
  const { workshop, className, ...attributes } = props
  const { agenda, handsOnModule } = workshop
  const { t } = useI18n()
  const hpModules = useHpModules(workshop)
  const hpDays = useHpDays(workshop)
  const content = useWorkshopContent(workshop)
  const [filter, setFilter] = useState(0)
  const [active, setActive] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(true)

  const modules = useMemo(
    () => buildCurriculumModules(hpModules, agenda, handsOnModule),
    [agenda, handsOnModule, hpModules],
  )

  const dayNumbers = useMemo(
    () => [...new Set(modules.map((module) => module.day))].sort((firstDay, secondDay) => firstDay - secondDay),
    [modules],
  )
  const filters = useMemo<FilterOption[]>(
    () => [
      { value: 0, label: t(`${NS}.curriculum.all`), meta: modules.length },
      ...dayNumbers.map((day) => {
        const list = modules.filter((module) => module.day === day)
        return {
          value: day,
          label: t(`${NS}.hero.dial.day`, { n: day }),
          meta: `${list[0]?.number}–${list[list.length - 1]?.number}`,
        }
      }),
    ],
    [dayNumbers, modules, t],
  )

  const groups = dayNumbers
    .filter((day) => filter === 0 || filter === day)
    .map((day) => ({
      day,
      title: hpDays.title(day),
      modules: modules.filter((module) => module.day === day),
    }))
  const current = modules[active]

  const changeFilter = (value: number, index = active) => {
    if (value === filter) return
    setFilter(value)
    if (value !== 0 && modules[index].day !== value) {
      const first = modules.find((module) => module.day === value)
      if (first) setActive(first.index)
    }
    setMobileOpen(true)
  }

  const select = (index: number) => {
    if (index === active) {
      setMobileOpen((open) => !open)
      return
    }
    setActive(index)
    setMobileOpen(true)
    if (filter !== 0 && modules[index].day !== filter) changeFilter(0)
  }

  const step = (delta: number) => {
    const next = Math.min(modules.length - 1, Math.max(0, active + delta))
    setActive(next)
    if (filter !== 0 && modules[next].day !== filter) changeFilter(modules[next].day, next)
  }

  const jump = (index: number) => {
    setActive(index)
    if (filter !== 0 && modules[index].day !== filter) changeFilter(0)
  }

  const filterGroup = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState<PillPosition | null>(null)
  const [animatePill, setAnimatePill] = useState(false)
  const previousFilters = useRef({ filter, filters })
  const pillMeasured = pill !== null

  const placePill = useCallback(() => {
    const button = filterGroup.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if (!button) return
    const { offsetLeft, offsetWidth } = button
    setPill((position) =>
      position?.x === offsetLeft && position.width === offsetWidth ? position : { x: offsetLeft, width: offsetWidth },
    )
  }, [])

  useLayoutEffect(() => {
    placePill()
    const group = filterGroup.current
    if (typeof ResizeObserver === 'undefined' || !group) return
    const observer = new ResizeObserver(placePill)
    observer.observe(group)
    return () => observer.disconnect()
  }, [placePill])

  useLayoutEffect(() => {
    if (previousFilters.current.filter === filter && previousFilters.current.filters === filters) return
    previousFilters.current = { filter, filters }
    placePill()
  }, [filter, filters, placePill])

  useLayoutEffect(() => {
    if (!pillMeasured || animatePill) return
    const frame = requestAnimationFrame(() => setAnimatePill(true))
    return () => cancelAnimationFrame(frame)
  }, [animatePill, pillMeasured])

  return (
    <section
      id="kurikulum"
      className={classNames('relative w-full px-4 sm:px-8 mt-20 lg:mt-32 scroll-mt-24', className)}
      {...attributes}
    >
      <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
        <div className="max-w-[720px]">
          <WorkshopEyebrow index="02" label={t(`${NS}.curriculum.eyebrow`)} />
          <h2
            className={classNames(
              'mt-6 text-[26px] sm:text-[34px] xl:text-[44px] font-[700] leading-[1.15] tracking-[-0.02em]',
              'text-[#0B1324] dark:text-white',
            )}
          >
            {content.text('curriculumTitle', `${NS}.curriculum.title`)}
          </h2>
          <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.7] text-[#475467] dark:text-[#A3A3A3]">
            {content.text('curriculumDescription', `${NS}.curriculum.desc`)}
          </p>
        </div>

        <div
          ref={filterGroup}
          role="group"
          aria-label={t(`${NS}.curriculum.eyebrow`)}
          className={classNames(
            'relative grid grid-cols-3 sm:inline-flex self-stretch sm:self-start lg:self-auto shrink-0 gap-1',
            'rounded-2xl border border-[#E4E7EC] bg-white p-1.5 shadow-[0_1px_2px_rgba(16,24,40,0.05)]',
            'dark:border-white/10 dark:bg-[#1D2426]',
          )}
        >
          {pill?.width ? (
            <span
              aria-hidden="true"
              className={classNames(
                styles.cmPill,
                'absolute left-0 top-1.5 bottom-1.5 rounded-xl bg-[#071427] dark:bg-[#1AB24F]',
                { [styles.isAnimated]: animatePill },
              )}
              style={{ width: `${pill.width}px`, transform: `translateX(${pill.x}px)` }}
            />
          ) : null}
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              className={classNames(
                'relative flex flex-col sm:flex-row items-center justify-center gap-x-2 rounded-xl px-3 sm:px-4 py-2',
                'text-[13px] sm:text-[14px] font-[600] transition-colors duration-300',
                filter === option.value
                  ? pill?.width
                    ? 'text-white'
                    : 'bg-[#071427] text-white dark:bg-[#1AB24F]'
                  : 'text-[#475467] hover:bg-[#F2F4F7] dark:text-[#A3A3A3] dark:hover:bg-white/5',
              )}
              onClick={() => changeFilter(option.value)}
            >
              {`${option.label} `}
              <span
                className={classNames(
                  'font-mono text-[11px] font-[500] transition-colors duration-300',
                  filter === option.value ? 'text-[#3DDC84] dark:text-white/80' : 'text-[#98A2B3]',
                )}
              >
                {option.meta}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div data-aos="fade-up" className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <p className="hidden lg:block text-[13.5px] text-[#667085] dark:text-[#A3A3A3]">
            {t(`${NS}.curriculum.hint`)}
          </p>
          <TransitionGroup tag="div" name="cm-group" classes={styles} className="relative -mt-6">
            {groups.map((group) => (
              <CurriculumGroup
                key={group.day}
                day={group.day}
                dayTitle={group.title}
                dayModules={group.modules}
                modules={modules}
                active={active}
                mobileOpen={mobileOpen}
                onSelectModule={select}
                translateMessage={t}
              />
            ))}
          </TransitionGroup>
        </div>

        <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
          <CurriculumModuleDetail
            module={current}
            modules={modules}
            total={modules.length}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
            onSelect={jump}
          />
        </div>
      </div>
    </section>
  )
}
