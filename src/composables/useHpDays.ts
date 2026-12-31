import type { WorkshopAgendaDay } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { pickText } from '@/utils/workshopText'

type DayMessage = { title: string }

const NS = 'workshop.healthpricing360'

export function useHpDays(workshop: { agenda?: WorkshopAgendaDay[] | null }) {
  const { t, tm, rt, locale } = useI18n()

  const fromSentris = (dayNumber: number) => (workshop.agenda || []).find((day) => day.day === dayNumber)

  const title = (dayNumber: number) => {
    const own = pickText(fromSentris(dayNumber)?.title, locale)
    if (own) return own
    const builtIn = tm<DayMessage[]>(`${NS}.days`)[dayNumber - 1]?.title
    return builtIn ? rt(builtIn) : t(`${NS}.hero.dial.day`, { n: dayNumber })
  }

  const summary = (dayNumber: number) => {
    const own = pickText(fromSentris(dayNumber)?.summary, locale)
    if (own) return own
    const builtIn = tm<string[]>(`${NS}.agenda.summaries`)[dayNumber - 1]
    return builtIn ? rt(builtIn) : ''
  }

  return { title, summary }
}
