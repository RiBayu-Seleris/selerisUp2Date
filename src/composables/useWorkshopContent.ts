import type { Workshop, WorkshopContent, WorkshopText } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { pickText } from '@/utils/workshopText'

type ListField = 'learningOutcomes' | 'learningMethods'
type TextField = Exclude<keyof WorkshopContent, ListField | 'showcase' | 'audience' | 'benefits'>

export function useWorkshopContent(workshop: Pick<Workshop, 'content'> | null | undefined) {
  const { t, tm, rt, locale } = useI18n()

  const pick = (value: WorkshopText | null | undefined) => pickText(value, locale)
  const text = (field: TextField, fallbackKey: string) => pick(workshop?.content?.[field]) || t(fallbackKey)

  const list = (field: ListField, fallbackKey: string) => {
    const items = (workshop?.content?.[field] || []).map(pick).filter(Boolean)
    return items.length ? items : tm<string[]>(fallbackKey).map((message) => rt(message))
  }

  return { pick, text, list }
}
