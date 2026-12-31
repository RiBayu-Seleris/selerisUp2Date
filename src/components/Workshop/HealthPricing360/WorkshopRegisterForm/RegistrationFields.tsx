import type { ChangeEvent } from 'react'
import { PARTICIPANT_CATEGORIES } from '@/composables/useWorkshopRegistration'
import type { useWorkshopRegistration, WorkshopRegistrationField } from '@/composables/useWorkshopRegistration'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import WorkshopField from '../WorkshopField'
import { fieldAttributes } from './fieldAttributes'

export interface RegistrationFieldsProps {
  registration: Pick<
    ReturnType<typeof useWorkshopRegistration>,
    'form' | 'errors' | 'setField' | 'touch' | 'revalidate'
  >
}

type TextField = 'fullName' | 'email' | 'organization' | 'jobTitle' | 'categoryOther'

const F = 'workshop.form'
const PARTICIPATION_OPTIONS = ['individual', 'team'] as const

const digitsOnly = (value: string, allowPlus: boolean): string => {
  const clean = value.replace(allowPlus ? /[^\d+]/g : /\D/g, '')
  return allowPlus ? clean.replace(/(?!^)\+/g, '') : clean
}

export default function RegistrationFields(props: RegistrationFieldsProps) {
  const { form, errors, setField, touch, revalidate } = props.registration
  const { t } = useI18n()

  const inputClass = (field: WorkshopRegistrationField) => [
    'w-full h-12 rounded-xl border bg-white px-4 text-[15px] text-[#0B1324]',
    'placeholder:text-[#98A2B3] outline-none transition-[border-color,box-shadow]',
    'dark:bg-[#141819] dark:text-white dark:placeholder:text-[#6B7280]',
    errors[field]
      ? 'border-[#F87171] focus:border-[#DC2626] focus:ring-4 focus:ring-[#DC2626]/10'
      : 'border-[#D0D5DD] focus:border-[#1AB24F] focus:ring-4 focus:ring-[#1AB24F]/15 dark:border-white/10',
  ]

  const changeText = (event: ChangeEvent<HTMLInputElement>, field: TextField) => {
    setField(field, event.currentTarget.value)
    revalidate(field)
  }

  const keepDigits = (event: ChangeEvent<HTMLInputElement>, field: 'whatsapp' | 'teamSize', allowPlus = false) => {
    const input = event.currentTarget
    const raw = input.value
    const clean = digitsOnly(raw, allowPlus)
    if (clean !== raw) {
      const caret = digitsOnly(raw.slice(0, input.selectionStart ?? raw.length), allowPlus).length
      input.value = clean
      input.setSelectionRange(caret, caret)
    }
    setField(field, clean)
    revalidate(field)
  }

  const categories = PARTICIPANT_CATEGORIES.map((value) => ({ value, label: t(`${F}.categories.${value}`) }))

  return (
    <>
      <WorkshopField id="hp-fullName" label={t(`${F}.fullName`)} error={errors.fullName} className="sm:col-span-2">
        <input
          {...fieldAttributes('fullName', errors.fullName)}
          value={form.fullName}
          type="text"
          name="name"
          autoComplete="name"
          maxLength={120}
          required
          placeholder={t(`${F}.fullNamePh`)}
          className={classNames(inputClass('fullName'))}
          onBlur={() => touch('fullName')}
          onChange={(event) => changeText(event, 'fullName')}
        />
      </WorkshopField>

      <WorkshopField id="hp-email" label={t(`${F}.email`)} error={errors.email}>
        <input
          {...fieldAttributes('email', errors.email)}
          value={form.email}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          maxLength={160}
          required
          placeholder={t(`${F}.emailPh`)}
          className={classNames(inputClass('email'))}
          onBlur={() => touch('email')}
          onChange={(event) => changeText(event, 'email')}
        />
      </WorkshopField>

      <WorkshopField id="hp-whatsapp" label={t(`${F}.whatsapp`)} error={errors.whatsapp}>
        <input
          {...fieldAttributes('whatsapp', errors.whatsapp)}
          value={form.whatsapp}
          type="tel"
          name="tel"
          autoComplete="tel"
          inputMode="tel"
          maxLength={16}
          required
          placeholder={t(`${F}.whatsappPh`)}
          className={classNames(inputClass('whatsapp'))}
          onBlur={() => touch('whatsapp')}
          onChange={(event) => keepDigits(event, 'whatsapp', true)}
        />
      </WorkshopField>

      <WorkshopField id="hp-organization" label={t(`${F}.organization`)} error={errors.organization}>
        <input
          {...fieldAttributes('organization', errors.organization)}
          value={form.organization}
          type="text"
          name="organization"
          autoComplete="organization"
          maxLength={160}
          required
          placeholder={t(`${F}.organizationPh`)}
          className={classNames(inputClass('organization'))}
          onBlur={() => touch('organization')}
          onChange={(event) => changeText(event, 'organization')}
        />
      </WorkshopField>

      <WorkshopField id="hp-jobTitle" label={t(`${F}.jobTitle`)} error={errors.jobTitle}>
        <input
          {...fieldAttributes('jobTitle', errors.jobTitle)}
          value={form.jobTitle}
          type="text"
          name="organization-title"
          autoComplete="organization-title"
          maxLength={120}
          required
          placeholder={t(`${F}.jobTitlePh`)}
          className={classNames(inputClass('jobTitle'))}
          onBlur={() => touch('jobTitle')}
          onChange={(event) => changeText(event, 'jobTitle')}
        />
      </WorkshopField>

      <WorkshopField
        id="hp-category"
        label={t(`${F}.category`)}
        error={errors.category}
        className={form.category === 'other' ? '' : 'sm:col-span-2'}
      >
        <div className="relative">
          <select
            {...fieldAttributes('category', errors.category)}
            value={form.category}
            name="category"
            required
            className={classNames(
              inputClass('category'),
              'appearance-none pr-10 cursor-pointer',
              form.category ? '' : 'text-[#9CA3AF] dark:text-[#6B7280]',
            )}
            onBlur={() => touch('category')}
            onChange={(event) => {
              setField('category', event.currentTarget.value)
              touch('category')
            }}
          >
            <option value="" disabled>
              {t(`${F}.categoryPh`)}
            </option>
            {categories.map((option) => (
              <option key={option.value} value={option.value} className="text-[#0F172A]">
                {option.label}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </WorkshopField>

      {form.category === 'other' ? (
        <WorkshopField id="hp-categoryOther" label={t(`${F}.categoryOther`)} error={errors.categoryOther}>
          <input
            {...fieldAttributes('categoryOther', errors.categoryOther)}
            value={form.categoryOther}
            type="text"
            maxLength={80}
            required
            className={classNames(inputClass('categoryOther'))}
            onBlur={() => touch('categoryOther')}
            onChange={(event) => changeText(event, 'categoryOther')}
          />
        </WorkshopField>
      ) : null}

      <fieldset className="sm:col-span-2">
        <legend className="text-[13.5px] font-[600] text-[#1F2937] dark:text-[#E5E7EB]">
          {t(`${F}.participation`)}
        </legend>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PARTICIPATION_OPTIONS.map((option) => (
            <label
              key={option}
              className={classNames(
                'relative flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors',
                form.participation === option
                  ? 'border-[#1AB24F] bg-[#1AB24F]/[0.05] ring-1 ring-[#1AB24F]'
                  : 'border-[#E5E7EB] hover:border-[#1AB24F]/50 dark:border-white/10',
              )}
            >
              <input
                checked={form.participation === option}
                type="radio"
                name="participation"
                value={option}
                className="peer sr-only"
                onChange={() => {
                  setField('participation', option)
                  revalidate('teamSize')
                }}
              />
              <span
                aria-hidden="true"
                className={classNames(
                  'mt-0.5 shrink-0 w-[18px] h-[18px] rounded-full border-2 flex items-center',
                  'justify-center peer-focus-visible:ring-4 peer-focus-visible:ring-[#1AB24F]/20',
                  form.participation === option ? 'border-[#1AB24F]' : 'border-[#D1D5DB] dark:border-white/25',
                )}
              >
                {form.participation === option ? <span className="w-2 h-2 rounded-full bg-[#1AB24F]" /> : null}
              </span>
              <span className="flex flex-col">
                <span className="text-[14.5px] font-[600] text-[#0F172A] dark:text-white">{t(`${F}.${option}`)}</span>
                <span className="mt-0.5 text-[12.5px] text-[#6B7280] dark:text-[#A3A3A3]">
                  {t(`${F}.${option}Desc`)}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {form.participation === 'team' ? (
        <WorkshopField id="hp-teamSize" label={t(`${F}.teamSize`)} error={errors.teamSize}>
          <input
            {...fieldAttributes('teamSize', errors.teamSize)}
            value={form.teamSize}
            type="text"
            inputMode="numeric"
            maxLength={3}
            required
            placeholder="5"
            className={classNames(inputClass('teamSize'))}
            onBlur={() => touch('teamSize')}
            onChange={(event) => keepDigits(event, 'teamSize')}
          />
        </WorkshopField>
      ) : null}
    </>
  )
}
