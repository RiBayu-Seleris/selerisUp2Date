import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { createPortal } from 'react-dom'
import shieldMark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import Transition from '@/components/motion/Transition'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { hentikanSmoothScroll, jalankanSmoothScroll } from '@/utils/smoothScroll'
import { pickText } from '@/utils/workshopText'
import WorkshopRegisterForm from './WorkshopRegisterForm'
import styles from './WorkshopRegisterModal.module.css'

export interface WorkshopRegisterModalProps extends Omit<ComponentPropsWithRef<'div'>, 'onClose'> {
  open?: boolean
  workshop: Workshop
  onClose?: () => void
}

const NS = 'workshop.healthpricing360'
const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export default function WorkshopRegisterModal(props: WorkshopRegisterModalProps) {
  const { open = false, workshop, onClose, onClick, className, ...attributes } = props
  const { t, tm, rt, locale } = useI18n()
  const steps = tm<string[]>(`${NS}.register.${workshop.payment ? 'stepsPaid' : 'steps'}`).map((message) => rt(message))
  const subtitle = pickText(workshop.subtitle, locale) || t(`${NS}.hero.subtitle`)
  const dialog = useRef<HTMLDivElement>(null)
  const initialOpen = useRef(open)
  const openHasChanged = useRef(false)
  const closeFromKeydown = useEffectEvent(() => onClose?.())

  useLayoutEffect(() => {
    if (initialOpen.current !== open) openHasChanged.current = true
    if (!openHasChanged.current || !open) return

    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeFromKeydown()
        return
      }
      if (event.key !== 'Tab' || !dialog.current) return
      const focusables = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (element) => element.offsetParent !== null,
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const lastFocus = document.activeElement
    hentikanSmoothScroll()
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeydown)
    dialog.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
      jalankanSmoothScroll()
      if (lastFocus instanceof HTMLElement || lastFocus instanceof SVGElement) lastFocus.focus()
    }
  }, [open])

  if (typeof document === 'undefined') return null

  return createPortal(
    <Transition name="rm" classes={styles} show={open}>
      <div
        className={classNames(
          'font-poppins fixed inset-0 z-[1000] flex items-end sm:items-center justify-center',
          'bg-[#020617]/70 backdrop-blur-sm sm:p-6',
          className,
        )}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose?.()
          onClick?.(event)
        }}
        {...attributes}
      >
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hp-register-title"
          tabIndex={-1}
          data-lenis-prevent=""
          className={classNames(
            styles.rmPanel,
            'relative flex max-h-[92dvh] sm:max-h-[min(860px,92vh)] w-full sm:max-w-[660px] flex-col',
            'overflow-hidden rounded-t-[28px] sm:rounded-[28px] bg-white',
            'shadow-[0_40px_80px_-30px_rgba(2,6,23,0.8)] outline-none dark:bg-[#1D2426]',
          )}
        >
          <header
            className={classNames(
              styles.rmHead,
              'relative isolate shrink-0 overflow-hidden px-6 pt-6 pb-5 sm:px-8 sm:pt-7 sm:pb-6 text-white',
            )}
          >
            <div
              aria-hidden="true"
              className="absolute -z-10 -right-16 -top-24 w-64 h-64 rounded-full bg-[#1AB24F]/30 blur-[80px]"
            />
            <div className="flex items-start justify-between gap-4">
              <span
                className={classNames(
                  'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] py-1',
                  'pl-1 pr-3',
                )}
              >
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                  <img src={shieldMark} alt="" width="14" height="14" className="w-3.5 h-3.5 object-contain" />
                </span>
                <span className="font-mono text-[10.5px] font-[600] uppercase tracking-[0.14em] text-[#3DDC84]">
                  {t(`${NS}.modal.kicker`)}
                </span>
              </span>
              <button
                type="button"
                aria-label={t(`${NS}.modal.close`)}
                className={classNames(
                  '-mr-2 -mt-1 inline-flex w-9 h-9 items-center justify-center rounded-xl text-white/70',
                  'transition-colors hover:bg-white/10 hover:text-white',
                )}
                onClick={() => onClose?.()}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <h2 id="hp-register-title" className="mt-4 text-[20px] sm:text-[24px] font-[700] leading-tight">
              {t(`${NS}.modal.title`)}{' '}
              <span className="block mt-1 text-[14px] sm:text-[15px] font-[500] text-white/60">
                {workshop.name} · {subtitle}
              </span>
            </h2>
            <ol className="mt-5 grid grid-cols-3 gap-2 text-[11.5px] sm:text-[12.5px] font-[500] text-white/75">
              {steps.map((step, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span
                    className={classNames(
                      'mt-px shrink-0 w-5 h-5 rounded-full flex items-center justify-center font-mono',
                      'text-[10px] font-[700]',
                      index === 0 ? 'bg-[#1AB24F] text-white' : 'border border-white/25 text-white/70',
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </header>

          <div data-lenis-prevent="" className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7">
            <WorkshopRegisterForm workshop={workshop} onDone={onClose} />
          </div>
        </div>
      </div>
    </Transition>,
    document.body,
  )
}
