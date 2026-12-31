const NAVBAR_OFFSET = 104

export interface ScrollToSectionOptions {
  smooth?: boolean
}

export function scrollToSection(id: string, { smooth = true }: ScrollToSectionOptions = {}): boolean {
  const el = document.getElementById(id)
  if (!el) return false
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET
  window.scrollTo({
    top: Math.max(0, top),
    behavior: smooth ? 'smooth' : 'auto',
  })
  return true
}
