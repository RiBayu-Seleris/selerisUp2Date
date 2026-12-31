import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
export interface ProfileHeaderProps extends ComponentPropsWithRef<'header'> {}
export default function ProfileHeader(props: ProfileHeaderProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()
  return (
    <header className={classNames('flex flex-col gap-3', className)} {...attributes}>
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 shrink-0 rounded-xl bg-[#2E97DF]/10 text-[#2E97DF] flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M3 8V5a2 2 0 0 1 2-2h3" />
            <path d="M16 3h3a2 2 0 0 1 2 2v3" />
            <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
            <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
            <path d="M9 10h.01M15 10h.01M9 15c.8.7 1.9 1 3 1s2.2-.3 3-1" />
          </svg>
        </span>
        <h2 className="text-[22px] md:text-[26px] font-semibold text-[#195279] dark:text-white leading-tight">
          {t('scanSdk.title')}
        </h2>
      </div>
      <p className="text-[14px] leading-relaxed text-[#6B7280] dark:text-[#A1A1AA]">{t('scanSdk.intro')}</p>
      <span
        className={classNames(
          'w-fit px-2.5 py-1 rounded-full bg-[#F3F4F6] dark:bg-[#27272A] text-[12px] text-[#6B7280]',
          'dark:text-[#A1A1AA]',
        )}
      >
        {t('scanSdk.allRequired')}
      </span>
    </header>
  )
}
