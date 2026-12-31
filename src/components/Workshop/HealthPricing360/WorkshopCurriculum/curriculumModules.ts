import type { HpModule, HpModuleType } from '@/composables/useHpModules'
import type { WorkshopAgendaDay } from '@/Data/workshops/healthpricing360'
import type { CurriculumModule } from '../CurriculumModuleDetail'

const ICONS = [
  ['m12 3 9 4.5-9 4.5-9-4.5L12 3Z', 'm3 12 9 4.5 9-4.5', 'm3 16.5 9 4.5 9-4.5'],
  ['M3 19.5h18', 'M4 19.5c3.2 0 4.3-12 8-12s4.8 12 8 12', 'M12 7.5v12'],
  ['M3 20.5h18', 'M6 17v-5', 'M10.5 17V6', 'M15 17V9.5', 'M19.5 17v-3'],
  ['M18 5H6l6 7-6 7h12'],
  ['M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
  ['M3 12h4l2-5 4 10 2-5h6'],
  ['M12 4v16', 'M7.5 20h9', 'M5 7h14', 'M5 7 2 13a3 3 0 0 0 6 0L5 7Z', 'm19 7-3 6a3 3 0 0 0 6 0l-3-6Z'],
  ['M12 3 5 6v5.5c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V6l-7-3Z', 'm9 12 2 2 4-4'],
  ['M4 7h9', 'M17 7h3', 'M15 5v4', 'M4 12h3', 'M11 12h9', 'M9 10v4', 'M4 17h11', 'M19 17h1', 'M17 15v4'],
  [
    'M9 3.5h6v3H9z',
    'M7 5H5.5A1.5 1.5 0 0 0 4 6.5v13A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 18.5 5H17',
    'm9 13.5 2 2 4-4',
  ],
]

function sessionOf(agenda: WorkshopAgendaDay[], moduleNumber: number) {
  for (const day of agenda) {
    const sessionIndex = day.sessions.findIndex((session) => session.module === moduleNumber)
    if (sessionIndex !== -1) {
      return { day: day.day, session: sessionIndex + 1, time: day.sessions[sessionIndex].time }
    }
  }
  return null
}

function typeOf(moduleNumber: number, handsOnModule: number): HpModuleType {
  if (moduleNumber === handsOnModule) return 'handsOn'
  if (moduleNumber === handsOnModule + 1) return 'simulation'
  return 'lecture'
}

export function buildCurriculumModules(
  modules: HpModule[],
  agenda: WorkshopAgendaDay[],
  handsOnModule: number,
): CurriculumModule[] {
  return modules.map((module, index) => {
    const session = sessionOf(agenda, module.number)
    return {
      index,
      number: String(module.number).padStart(2, '0'),
      title: module.title,
      scope: module.scope,
      topics: module.topics,
      icon: ICONS[(module.number - 1) % ICONS.length],
      type: module.type || typeOf(module.number, handsOnModule),
      day: session?.day ?? module.day ?? 1,
      session: session?.session ?? module.number,
      time: session?.time ?? null,
    }
  })
}
