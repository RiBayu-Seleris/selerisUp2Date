import type { ComponentPropsWithRef } from 'react'
import type { TranslateFunction } from '@/i18n'
import { classNames } from '@/utils/classNames'
import CurriculumModuleDetail from '../CurriculumModuleDetail'
import type { CurriculumModule } from '../CurriculumModuleDetail'

export interface CurriculumGroupProps extends ComponentPropsWithRef<'div'> {
  day: number
  dayTitle: string
  dayModules: CurriculumModule[]
  modules: CurriculumModule[]
  active: number
  mobileOpen: boolean
  onSelectModule: (index: number) => void
  translateMessage: TranslateFunction
}

const NS = 'workshop.healthpricing360'

export default function CurriculumGroup(props: CurriculumGroupProps) {
  const {
    day,
    dayTitle,
    dayModules,
    modules,
    active,
    mobileOpen,
    onSelectModule,
    translateMessage,
    className,
    ...attributes
  } = props

  return (
    <div className={classNames('mt-6', className)} {...attributes}>
      <div className="flex items-center gap-3 px-1">
        <span className={classNames('w-2 h-2 rounded-full', day === 1 ? 'bg-[#1AB24F]' : 'bg-[#0071E7]')} />
        <span
          className={classNames(
            'font-mono text-[11px] font-[600] uppercase tracking-[0.14em]',
            day === 1 ? 'text-[#138A3D] dark:text-[#5EE38F]' : 'text-[#0059B8] dark:text-[#4AA8FF]',
          )}
        >
          {translateMessage(`${NS}.hero.dial.day`, { n: day })}
        </span>
        <span className="truncate text-[13px] font-[500] text-[#667085] dark:text-[#A3A3A3]">{dayTitle}</span>
      </div>

      <ol className="mt-3 flex flex-col gap-2">
        {dayModules.map((module) => {
          const isActive = active === module.index
          return (
            <li key={module.index}>
              <button
                type="button"
                aria-expanded={isActive && mobileOpen}
                aria-controls={`cm-detail-${module.index}`}
                className={classNames(
                  'group flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left',
                  'transition-all duration-300',
                  isActive
                    ? module.day === 1
                      ? 'border-[#1AB24F]/50 bg-white shadow-[0_14px_34px_-22px_rgba(26,178,79,0.8)] dark:bg-[#1D2426]'
                      : 'border-[#0071E7]/45 bg-white shadow-[0_14px_34px_-22px_rgba(0,113,231,0.8)] dark:bg-[#1D2426]'
                    : [
                        'border-transparent hover:border-[#E4E7EC] hover:bg-white',
                        'dark:hover:border-white/10 dark:hover:bg-white/[0.03]',
                      ],
                )}
                onClick={() => onSelectModule(module.index)}
              >
                <span
                  className={classNames(
                    'shrink-0 inline-flex w-11 h-11 items-center justify-center rounded-xl font-mono',
                    'text-[14px] font-[700] transition-colors',
                    isActive
                      ? module.day === 1
                        ? 'bg-[#1AB24F] text-white'
                        : 'bg-[#0071E7] text-white'
                      : [
                          'bg-[#F2F4F7] text-[#475467] group-hover:text-[#0B1324]',
                          'dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                        ],
                  )}
                >
                  {module.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={classNames(
                      'block text-[14.5px] sm:text-[15px] font-[600] leading-[1.35]',
                      isActive ? 'text-[#0B1324] dark:text-white' : 'text-[#344054] dark:text-[#D1D5DB]',
                    )}
                  >
                    {module.title}
                  </span>
                  {module.type !== 'lecture' ? (
                    <span
                      className={classNames(
                        'mt-1 inline-block font-mono text-[10.5px] font-[600] uppercase tracking-[0.1em]',
                        module.type === 'handsOn'
                          ? 'text-[#0071E7] dark:text-[#4AA8FF]'
                          : 'text-[#138A3D] dark:text-[#5EE38F]',
                      )}
                    >
                      {translateMessage(`${NS}.curriculum.types.${module.type}`)}
                    </span>
                  ) : null}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className={classNames('shrink-0 w-4 h-4 transition-transform duration-300', [
                    isActive ? 'text-[#0B1324] dark:text-white lg:translate-x-0.5' : 'text-[#98A2B3]',
                    isActive && mobileOpen ? 'rotate-90 lg:rotate-0' : '',
                  ])}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>

              {isActive && mobileOpen ? (
                <div id={`cm-detail-${module.index}`} className="lg:hidden mt-2">
                  <CurriculumModuleDetail module={module} modules={modules} total={modules.length} compact />
                </div>
              ) : null}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
