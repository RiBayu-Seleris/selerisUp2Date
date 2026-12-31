import { createStore, useStoreValue } from '@/stores/createStore'

const SHARED_THEME_COOKIE = 'seleris-theme'
const SHARED_COOKIE_DOMAIN = 'seleris.ai'
const SHARED_THEME_MAX_AGE_SECONDS = 60 * 60 * 24 * 365
const THEME_STORAGE_KEY = 'isDark'
const LIGHT_ONLY_PATH_PREFIX = '/product'

export const themeStore = createStore({ isDark: false })

function isOnSharedDomain(): boolean {
  const host = window.location.hostname
  return host === SHARED_COOKIE_DOMAIN || host.endsWith(`.${SHARED_COOKIE_DOMAIN}`)
}

function applyTheme(): void {
  const isLightOnlyPage = window.location.pathname.startsWith(LIGHT_ONLY_PATH_PREFIX)
  document.documentElement.classList.toggle('dark', themeStore.getState().isDark && !isLightOnlyPage)
}

function shareTheme(): void {
  if (!isOnSharedDomain()) return
  document.cookie = [
    `${SHARED_THEME_COOKIE}=${themeStore.getState().isDark ? 'dark' : 'light'}`,
    `domain=${SHARED_COOKIE_DOMAIN}`,
    'path=/',
    `max-age=${SHARED_THEME_MAX_AGE_SECONDS}`,
    'secure',
    'samesite=lax',
  ].join('; ')
}

function setIsDark(isDark: boolean): void {
  const hasChanged = themeStore.getState().isDark !== isDark
  themeStore.setState({ isDark })
  if (hasChanged) applyTheme()
}

export function loadTheme(): void {
  setIsDark(localStorage.getItem(THEME_STORAGE_KEY) === 'true')
  applyTheme()
  shareTheme()
}

export function toggleTheme(): void {
  setIsDark(!themeStore.getState().isDark)
  applyTheme()
  localStorage.setItem(THEME_STORAGE_KEY, themeStore.getState().isDark.toString())
  shareTheme()
}

export function useThemeStore() {
  const isDark = useStoreValue(themeStore, (state) => state.isDark)
  return { isDark, toggleTheme, loadTheme }
}
