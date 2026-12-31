import { isLocale, setI18nLocale, type Locale } from '@/i18n'
import { createStore, useStoreValue } from '@/stores/createStore'

export interface LanguageOption {
  code: Locale
  short: string
  label: string
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'id', short: 'ID', label: 'Bahasa Indonesia' },
]

const DEFAULT_LOCALE: Locale = 'en'
const LOCALE_STORAGE_KEY = 'locale'

export const languageStore = createStore<{ locale: Locale }>({ locale: DEFAULT_LOCALE })

function applyLanguage(): void {
  const { locale } = languageStore.getState()
  document.documentElement.setAttribute('lang', locale)
  setI18nLocale(locale)
}

function updateLocale(locale: Locale): void {
  const hasChanged = languageStore.getState().locale !== locale
  languageStore.setState({ locale })
  if (hasChanged) applyLanguage()
}

export function loadLanguage(): void {
  const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
  updateLocale(isLocale(saved) ? saved : DEFAULT_LOCALE)
  applyLanguage()
}

export function setLocale(code: string): void {
  if (!isLocale(code)) return
  updateLocale(code)
  applyLanguage()
  localStorage.setItem(LOCALE_STORAGE_KEY, code)
}

function findLanguage(locale: Locale): LanguageOption {
  return LANGUAGES.find((language) => language.code === locale) ?? LANGUAGES[0]
}

export function useLanguageStore() {
  const locale = useStoreValue(languageStore, (state) => state.locale)
  return { locale, languages: LANGUAGES, current: findLanguage(locale), setLocale, loadLanguage }
}
