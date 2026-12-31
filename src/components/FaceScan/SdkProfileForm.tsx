import { useLayoutEffect, useState } from 'react'
import type { ComponentPropsWithRef, SubmitEvent } from 'react'
import { validateProfile } from '@seleris/rppg-vue'
import type { SelerisProfile } from '@seleris/rppg-vue'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import SdkFieldError from '@/components/FaceScan/SdkFieldError'
import BasicFields from './SdkProfileForm/BasicFields'
import LifestyleFields from './SdkProfileForm/LifestyleFields'
import ProfileHeader from './SdkProfileForm/ProfileHeader'
import { bentukProfil, INITIAL_PROFILE, periksaTampilan } from './SdkProfileForm/profileValidation'
import type { FieldErrors, LifestyleKey, ProfileFieldMessages, ProfileValues } from './SdkProfileForm/profileValidation'

export interface SdkProfileFormProps extends Omit<ComponentPropsWithRef<'form'>, 'onSubmit'> {
  onSubmit?: (profile: SelerisProfile) => void
}

export default function SdkProfileForm(props: SdkProfileFormProps) {
  const { onSubmit, className, ...attributes } = props
  const { t } = useI18n()
  const [form, setForm] = useState<ProfileValues>(INITIAL_PROFILE)
  const [setuju, setSetuju] = useState(false)
  const [galat, setGalat] = useState<FieldErrors>({})
  const [sudahDisubmit, setSudahDisubmit] = useState(false)
  const adaGalat = Object.keys(galat).length > 0

  useLayoutEffect(() => {
    if (!Object.keys(galat).length) return
    const element = document.querySelector<HTMLElement>("[data-galat='true']")
    element?.focus?.()
    element?.scrollIntoView?.({ block: 'center' })
  }, [galat])

  const kirim = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSudahDisubmit(true)
    const errors = periksaTampilan(form, setuju, t)
    if (Object.keys(errors).length) {
      setGalat(errors)
      return
    }
    const profil = bentukProfil(form)
    const masalah = validateProfile(profil)
    if (masalah.length) {
      masalah.forEach((issue) => {
        const key = String(issue.field).split('.').pop() ?? 'undefined'
        errors[key] = issue.message
      })
      setGalat(errors)
      return
    }
    setGalat(errors)
    onSubmit?.(profil as SelerisProfile)
  }

  const pesanGalat = (key: string) => (sudahDisubmit && galat[key]) || ''
  const fieldMessages: ProfileFieldMessages = {
    tandaGalat: (key) => (sudahDisubmit && galat[key] ? 'true' : null),
    salah: (key) => sudahDisubmit && !!galat[key],
    pesanGalat,
  }
  const { tandaGalat } = fieldMessages

  const updateNumber = (key: 'age' | 'heightCm' | 'weightKg', value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
  }
  const updateSex = (value: string | number) => {
    if (value === 'Male' || value === 'Female') setForm((current) => ({ ...current, sex: value }))
  }
  const updateLifestyle = (key: LifestyleKey, value: boolean) => {
    setForm((current) => ({ ...current, lifestyle: { ...current.lifestyle, [key]: value } }))
  }

  return (
    <form className={classNames('w-full flex flex-col gap-7', className)} onSubmit={kirim} {...attributes}>
      <ProfileHeader />
      <BasicFields form={form} {...fieldMessages} onUpdateNumber={updateNumber} onUpdateSex={updateSex} />
      <LifestyleFields
        lifestyle={form.lifestyle}
        tandaGalat={tandaGalat}
        pesanGalat={pesanGalat}
        onUpdateLifestyle={updateLifestyle}
      />
      <div className="flex flex-col gap-2">
        <label
          className={classNames(
            'relative flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors',
            'duration-200',
            setuju
              ? 'border-[#2E97DF] bg-[#2E97DF]/5'
              : 'border-[#D1D5DB] dark:border-[#3F3F46] hover:border-[#2E97DF]/60',
          )}
        >
          <input
            checked={setuju}
            onChange={(event) => setSetuju(event.currentTarget.checked)}
            type="checkbox"
            data-galat={tandaGalat('consent')}
            className="peer sr-only"
          />
          <span
            className={classNames(
              'mt-0.5 w-5 h-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-colors',
              'duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-[#2E97DF]/50',
              setuju ? 'bg-[#2E97DF] border-[#2E97DF]' : 'border-[#D1D5DB] dark:border-[#52525B]',
            )}
          >
            {setuju ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3 h-3 text-white"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            ) : null}
          </span>
          <span className="text-[13px] leading-relaxed text-[#6B7280] dark:text-[#A1A1AA]">{t('scanSdk.consent')}</span>
        </label>
        <SdkFieldError pesan={pesanGalat('consent')} />
      </div>
      <div className="flex flex-col gap-3">
        <button
          type="submit"
          className={classNames(
            'group w-full h-12 rounded-xl bg-gradient-to-r from-[#1E6493] to-[#2E97DF] text-white font-medium',
            'flex items-center justify-center gap-2 shadow-lg shadow-[#2E97DF]/20 transition-all duration-300',
            'hover:scale-[1.02] active:scale-[0.99]',
          )}
        >
          {t('scanSdk.continue')}{' '}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </button>
        {sudahDisubmit && adaGalat ? (
          <p className="text-[13px] text-center text-red-600 dark:text-red-400">{t('scanSdk.allRequired')}</p>
        ) : null}
      </div>
    </form>
  )
}
