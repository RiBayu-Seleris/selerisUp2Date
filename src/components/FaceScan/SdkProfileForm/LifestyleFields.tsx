import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import SdkFieldError from '@/components/FaceScan/SdkFieldError'
import type { LifestyleKey, ProfileValues } from './profileValidation'
export interface LifestyleFieldsProps extends ComponentPropsWithRef<'fieldset'> {
  lifestyle: ProfileValues['lifestyle']
  onUpdateLifestyle: (key: LifestyleKey, value: boolean) => void
  tandaGalat: (key: string) => 'true' | null
  pesanGalat: (key: string) => string
}

export default function LifestyleFields(props: LifestyleFieldsProps) {
  const { lifestyle, onUpdateLifestyle, tandaGalat, pesanGalat, className, ...attributes } = props
  const { t } = useI18n()
  const pertanyaanGayaHidup: { kunci: LifestyleKey; label: string }[] = [
    { kunci: 'smoking', label: t('scanSdk.smoking') },
    { kunci: 'alcohol', label: t('scanSdk.alcohol') },
    { kunci: 'motorcycle', label: t('scanSdk.motorcycle') },
  ]
  return (
    <fieldset className={classNames('flex flex-col gap-5', className)} {...attributes}>
      <legend className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-lg bg-[#2AB857]/10 text-[#2AB857] flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="M22 12h-4l-3 8L9 4l-3 8H2" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold text-[#374151] dark:text-white">{t('scanSdk.groupLifestyle')}</span>
      </legend>
      {pertanyaanGayaHidup.map((tanya) => (
        <fieldset key={tanya.kunci} className="flex flex-col gap-2.5">
          <legend className="text-[14px] font-medium text-[#374151] dark:text-white">{tanya.label}</legend>
          <div className="grid grid-cols-2 gap-3">
            {[
              { nilai: true, teks: t('scanSdk.yes') },
              { nilai: false, teks: t('scanSdk.no') },
            ].map((pilihan) => (
              <label key={String(pilihan.nilai)} className="relative block cursor-pointer">
                <input
                  checked={lifestyle[tanya.kunci] === pilihan.nilai}
                  onChange={() => onUpdateLifestyle(tanya.kunci, pilihan.nilai)}
                  type="radio"
                  name={tanya.kunci}
                  value={String(pilihan.nilai)}
                  data-galat={tandaGalat(tanya.kunci)}
                  className="peer sr-only"
                />
                <span
                  className={classNames(
                    'flex items-center justify-center gap-2.5 h-12 rounded-xl border transition-all',
                    'duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#2E97DF]/50',
                    lifestyle[tanya.kunci] === pilihan.nilai
                      ? 'border-[#2E97DF] bg-[#2E97DF]/10 text-[#195279] dark:text-white font-medium'
                      : classNames(
                          'border-[#D1D5DB] dark:border-[#3F3F46] text-[#374151] dark:text-[#D4D4D4]',
                          'hover:border-[#2E97DF]/60',
                        ),
                  )}
                >
                  <span
                    className={classNames(
                      'w-[18px] h-[18px] shrink-0 rounded-full border-2 flex items-center justify-center',
                      'transition-colors duration-200',
                      lifestyle[tanya.kunci] === pilihan.nilai
                        ? 'border-[#2E97DF]'
                        : 'border-[#D1D5DB] dark:border-[#52525B]',
                    )}
                  >
                    {lifestyle[tanya.kunci] === pilihan.nilai ? (
                      <span className="w-2 h-2 rounded-full bg-[#2E97DF]"></span>
                    ) : null}
                  </span>
                  <span className="text-[15px]">{pilihan.teks}</span>
                </span>
              </label>
            ))}
          </div>
          <SdkFieldError pesan={pesanGalat(tanya.kunci)} />
        </fieldset>
      ))}
    </fieldset>
  )
}
