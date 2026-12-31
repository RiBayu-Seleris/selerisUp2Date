import type { WorkshopText } from '@/Data/workshops/healthpricing360'
import en from '@/locales/en.json'
import id from '@/locales/id.json'

type EnglishGlossaryKey = keyof typeof en.workshop.glossary

const normalize = (text: unknown): string =>
  String(text ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()

const englishByIndonesian = new Map<string, string>(
  Object.entries(id.workshop?.glossary || {})
    .filter(([key]) => en.workshop?.glossary?.[key as EnglishGlossaryKey])
    .map(([key, source]) => [normalize(source), en.workshop.glossary[key as EnglishGlossaryKey]]),
)

export const toEnglish = (text: unknown): string => englishByIndonesian.get(normalize(text)) || ''

export const pickText = (value: WorkshopText | null | undefined, locale: string): string => {
  if (!value) return ''
  if (typeof value === 'string') {
    return locale === 'en' ? toEnglish(value) || value : value
  }
  if (locale === 'en') return value.en || toEnglish(value.id) || value.id || ''
  return value.id || value.en || ''
}
