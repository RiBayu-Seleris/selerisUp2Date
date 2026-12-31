import { useCallback, useMemo, useSyncExternalStore } from 'react'
import en from '@/locales/en.json'
import id from '@/locales/id.json'
import { formatMessage, resolveMessagePath, type MessageValue, type TranslateArgument } from '@/utils/messageFormat'

export type { MessageValue, NamedValues, TranslateArgument } from '@/utils/messageFormat'

export type Locale = 'en' | 'id'

export const SUPPORTED_LOCALES: Locale[] = ['en', 'id']
export const DEFAULT_LOCALE: Locale = 'en'

const LOCALE_STORAGE_KEY = 'locale'

const MESSAGES: Record<Locale, MessageValue> = { en, id }

export function isLocale(value: unknown): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale)
}

function readSavedLocale(): string | null {
  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

const savedLocale = typeof window === 'undefined' ? null : readSavedLocale()
let currentLocale: Locale = isLocale(savedLocale) ? savedLocale : DEFAULT_LOCALE

if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('lang', currentLocale)
}

const localeListeners = new Set<() => void>()

function subscribeToLocale(listener: () => void): () => void {
  localeListeners.add(listener)
  return () => {
    localeListeners.delete(listener)
  }
}

export function getLocale(): Locale {
  return currentLocale
}

export function setI18nLocale(locale: Locale): void {
  if (locale === currentLocale) return
  currentLocale = locale
  localeListeners.forEach((listener) => listener())
}

function findMessage(locale: Locale, key: string): MessageValue | undefined {
  const chain: Locale[] = locale === DEFAULT_LOCALE ? [locale] : [locale, DEFAULT_LOCALE]
  for (const candidate of chain) {
    const value = resolveMessagePath(MESSAGES[candidate], key)
    if (value !== undefined) return value
  }
  return undefined
}

export function translate(locale: Locale, key: string, first?: TranslateArgument, second?: TranslateArgument): string {
  const message = findMessage(locale, key)
  if (typeof message !== 'string') return key
  return formatMessage(message, first, second)
}

export function translateMessages<T extends MessageValue = MessageValue>(locale: Locale, key: string): T {
  return (findMessage(locale, key) ?? {}) as T
}

export function renderMessage(
  message: MessageValue | undefined,
  first?: TranslateArgument,
  second?: TranslateArgument,
): string {
  if (typeof message !== 'string') return ''
  return formatMessage(message, first, second)
}

export type TranslateFunction = (key: string, first?: TranslateArgument, second?: TranslateArgument) => string

export type TranslateMessagesFunction = <T extends MessageValue = MessageValue>(key: string) => T

export interface I18nApi {
  locale: Locale
  t: TranslateFunction
  tm: TranslateMessagesFunction
  rt: typeof renderMessage
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribeToLocale, getLocale, getLocale)
}

export function useI18n(): I18nApi {
  const locale = useLocale()
  const t = useCallback<TranslateFunction>((key, first, second) => translate(locale, key, first, second), [locale])
  const tm = useCallback<TranslateMessagesFunction>(
    <T extends MessageValue = MessageValue>(key: string) => translateMessages<T>(locale, key),
    [locale],
  )
  return useMemo(() => ({ locale, t, tm, rt: renderMessage }), [locale, t, tm])
}
