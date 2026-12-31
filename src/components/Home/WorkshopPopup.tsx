import { createPortal } from 'react-dom'
import { useWorkshopPopup } from './WorkshopPopup/useWorkshopPopup'
import { useI18n } from '@/i18n'
import { healthPricing360 as workshop } from '@/Data/workshops/healthpricing360'
import { useWorkshopInfo } from '@/composables/useWorkshopInfo'
import shieldMark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import ResourceWorkshop from '@/components/icons/ResourceWorkshop'
import { useSidebarStore } from '@/stores/sidebar'
import { pickText } from '@/utils/workshopText'
import { classNames } from '@/utils/classNames'
import RouterLink from '@/components/RouterLink'
import Transition from '@/components/motion/Transition'
import styles from './WorkshopPopup.module.css'

export default function WorkshopPopup() {
  const { t, locale } = useI18n()
  const { isOpen: isSidebarOpen } = useSidebarStore()
  const { visible, info, close } = useWorkshopPopup()
  const { dateLabel, timeLabel, formatLabel } = useWorkshopInfo(info)
  const title = pickText(info.subtitle, locale) || t('workshop.healthpricing360.popup.title')

  return createPortal(
    <Transition name="workshop-popup" classes={styles}>
      {visible && !isSidebarOpen ? (
        <aside
          aria-label={t('workshop.healthpricing360.popup.label')}
          className="workshop-popup font-poppins fixed z-40 left-4 right-4 bottom-[76px] sm:left-auto sm:right-5 sm:w-[352px] lg:right-[104px] lg:bottom-6 rounded-[20px] bg-white dark:bg-[#1D2426] shadow-[0_24px_60px_-18px_rgba(10,46,30,0.45)] ring-1 ring-black/5 dark:ring-white/10 overflow-hidden"
        >
          <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0E3B2A_0%,#145C3E_60%,#1A7049_100%)] px-4 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-4">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 w-40 h-40 rounded-full border border-white/10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-4 w-24 h-24 rounded-full border border-dashed border-white/15"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-8 w-10 h-10 rounded-full bg-white/[0.07]"
            />
            <div className="relative flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-[600] tracking-[0.12em] text-white uppercase">
                <span className={classNames('w-1.5 h-1.5 rounded-full bg-[#5EE38F]', styles.workshopPopupDot)} />{' '}
                {t('workshop.healthpricing360.popup.chip')}
              </span>
              <button
                type="button"
                aria-label={t('workshop.healthpricing360.popup.close')}
                className="-mr-1 -mt-0.5 w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                onClick={close}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="relative mt-4 hidden sm:flex items-center gap-3">
              <span className="w-10 h-10 shrink-0 rounded-full bg-white flex items-center justify-center ring-2 ring-white/25">
                <img src={shieldMark} alt="" className="w-6 h-6 object-contain" width="24" height="24" />
              </span>
              <span className="flex flex-col min-w-0">
                <span className="text-[13px] font-[600] text-white leading-tight">
                  {t('workshop.healthpricing360.popup.host')}
                </span>
                <span className="text-[11.5px] text-white/70 mt-0.5 leading-snug">
                  {t('workshop.healthpricing360.popup.meta')}
                </span>
              </span>
            </div>
          </div>
          <div className="px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5">
            <p className="text-[15px] sm:text-[17px] font-[700] leading-snug text-[#111827] dark:text-white">
              {workshop.name} <span className="block font-[600] text-[#374151] dark:text-[#D1D5DB]">{title}</span>
            </p>
            <ul className="mt-2 sm:mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[#4B5563] dark:text-[#A3A3A3]">
              <li className="inline-flex items-center gap-1.5">
                <span className="w-4 h-4 text-[#159447] dark:text-[#5EE38F]">
                  <ResourceWorkshop />
                </span>{' '}
                {dateLabel || t('workshop.healthpricing360.popup.scheduleTba')}
              </li>
              {timeLabel ? (
                <>
                  <li aria-hidden="true" className="text-[#D1D5DB]">
                    •
                  </li>
                  <li>{timeLabel}</li>
                </>
              ) : null}
              {formatLabel ? (
                <>
                  <li aria-hidden="true" className="text-[#D1D5DB]">
                    •
                  </li>
                  <li className="font-[600] text-[#159447] dark:text-[#5EE38F]">{formatLabel}</li>
                </>
              ) : null}
            </ul>
            <RouterLink
              to={`${workshop.path}#daftar`}
              className="group mt-3 sm:mt-4 flex h-10 sm:h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1E7A4C] hover:bg-[#17663F] text-[14.5px] font-[600] text-white transition-colors"
              onClick={close}
            >
              {t('workshop.healthpricing360.popup.cta')}{' '}
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </RouterLink>
          </div>
        </aside>
      ) : null}
    </Transition>,
    document.body,
  )
}
