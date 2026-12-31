import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'
import type { Locale } from '@/i18n'
import { useLanguageStore } from '@/stores/language'
import { classNames } from '@/utils/classNames'

export interface LanguageSwitcherProps extends ComponentPropsWithRef<'div'> {}

export default function LanguageSwitcher(props: LanguageSwitcherProps) {
  const { className, ref, ...attributes } = props
  const languageStore = useLanguageStore()
  const { t } = useI18n()
  const [isOpen, setIsOpen] = useState(false)
  const rootElement = useRef<HTMLDivElement>(null)

  useImperativeHandle(ref, () => rootElement.current!, [])

  function selectLanguage(code: Locale) {
    languageStore.setLocale(code)
    setIsOpen(false)
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootElement.current && event.target instanceof Node && !rootElement.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('click', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('click', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <div ref={rootElement} className={classNames('relative shrink-0', className)} {...attributes}>
      <button
        type="button"
        aria-label={t('common.changeLanguage')}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={classNames(
          'h-10 sm:h-11 lg:h-10 xl:h-11 px-2.5 sm:px-3 rounded-lg bg-white dark:bg-[#323232]',
          'border-[0.5px] border-[#DEDEDE] dark:border-[#FAFAFA]/30',
          'shadow-[inset_0px_0px_17px_-3px_rgba(0,_0,_0,_0.1)]',
          'cursor-pointer flex items-center gap-1.5 transition-all duration-300',
          'hover:border-[#1AB24F]/60 dark:hover:border-[#FAFAFA]/60',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1AB24F]/60',
        )}
      >
        <svg
          className="hidden sm:block w-[18px] h-[18px] sm:w-5 sm:h-5 text-[#1AB24F] dark:text-[#FAFAFA]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 010 18a15 15 0 010-18z" />
        </svg>

        <span className="text-[13px] sm:text-sm font-medium text-[#434343] dark:text-[#FAFAFA] leading-none">
          {languageStore.current.short}
        </span>

        <svg
          className={classNames(
            'w-3.5 h-3.5 text-[#878787] dark:text-[#FAFAFA]/70 transition-transform duration-300',
            isOpen ? 'rotate-180' : 'rotate-0',
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <Transition
        enterActiveClass="transition ease-out duration-200"
        enterFromClass="opacity-0 -translate-y-1"
        enterToClass="opacity-100 translate-y-0"
        leaveActiveClass="transition ease-in duration-150"
        leaveFromClass="opacity-100 translate-y-0"
        leaveToClass="opacity-0 -translate-y-1"
        show={isOpen}
      >
        <ul
          role="listbox"
          className={classNames(
            'absolute right-0 top-full mt-2 w-max min-w-[11rem] max-w-[calc(100vw-2rem)] py-1.5 rounded-lg',
            'bg-white dark:bg-[#323232] border-[0.5px] border-[#DEDEDE] dark:border-[#FAFAFA]/30',
            'shadow-lg z-50 overflow-hidden',
          )}
        >
          {languageStore.languages.map((language) => (
            <li key={language.code}>
              <button
                type="button"
                role="option"
                aria-selected={languageStore.locale === language.code}
                onClick={() => selectLanguage(language.code)}
                className={classNames(
                  'w-full flex items-center justify-between gap-3 px-3 py-2 text-left text-[13px] sm:text-sm',
                  'transition-colors duration-200 hover:bg-[#1AB24F]/10 dark:hover:bg-[#FAFAFA]/10',
                  languageStore.locale === language.code
                    ? 'text-[#1AB24F] font-medium'
                    : 'text-[#434343] dark:text-[#FAFAFA]',
                )}
              >
                <span className="whitespace-nowrap">{language.label}</span>
                {languageStore.locale === language.code ? (
                  <svg
                    className="w-4 h-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                ) : (
                  <span className="shrink-0 text-[11px] text-[#878787] dark:text-[#FAFAFA]/50">{language.short}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </Transition>
    </div>
  )
}
