import { useMemo } from 'react'
import type { LocalizedWorkshopText, WorkshopModule } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import type { Locale } from '@/i18n'

export type HpModuleType = 'lecture' | 'handsOn' | 'simulation'

export interface HpModule {
  number: number
  day: number | null
  type: HpModuleType | null
  title: string
  scope: string
  topics: string[]
}

type ModuleMessage = {
  title: string
  scope: string
  topics?: string[]
}

const NS = 'workshop.healthpricing360'

const TYPES: Record<string, HpModuleType | undefined> = {
  lecture: 'lecture',
  hands_on: 'handsOn',
  simulation: 'simulation',
}

function pick(value: LocalizedWorkshopText | null | undefined, locale: Locale): string {
  return value?.[locale] || value?.id || ''
}

export function useHpModules(workshop: { modules?: WorkshopModule[] | null }): HpModule[] {
  const { tm, rt, locale } = useI18n()
  const remote = workshop.modules

  return useMemo(() => {
    const base: HpModule[] = tm<ModuleMessage[]>(`${NS}.modules`).map((module, index) => ({
      number: index + 1,
      day: null,
      type: null,
      title: rt(module.title),
      scope: rt(module.scope),
      topics: (module.topics || []).map((topic) => rt(topic)),
    }))
    if (!remote?.length) return base
    return [...remote]
      .sort((firstModule, secondModule) => firstModule.number - secondModule.number)
      .map((module) => {
        const fallback = base.find((entry) => entry.number === module.number)
        return {
          number: module.number,
          day: module.day ?? null,
          title: pick(module.title, locale) || fallback?.title || '',
          scope: pick(module.summary, locale) || fallback?.scope || '',
          topics: (module.topics || []).length
            ? module.topics.map((topic) => pick(topic, locale)).filter(Boolean)
            : fallback?.topics || [],
          type: TYPES[module.type ?? ''] || null,
        }
      })
  }, [locale, remote, rt, tm])
}
