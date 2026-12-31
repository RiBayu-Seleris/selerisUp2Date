import RouterLink from '@/components/RouterLink'
import type { useWorkshopRegistration } from '@/composables/useWorkshopRegistration'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { fieldAttributes } from './fieldAttributes'

export interface RegistrationActionsProps {
  registration: Pick<
    ReturnType<typeof useWorkshopRegistration>,
    'form' | 'errors' | 'status' | 'message' | 'progress' | 'setField' | 'touch'
  >
}

const F = 'workshop.form'

export default function RegistrationActions(props: RegistrationActionsProps) {
  const { form, errors, status, message, progress, setField, touch } = props.registration
  const { t, tm } = useI18n()
  const [beforePolicy, afterPolicy] = tm<string>(`${F}.consent`).split('{policy}')
  const submitLabel =
    status !== 'submitting'
      ? t(`${F}.submit`)
      : progress > 0 && progress < 100
        ? t(`${F}.uploading`, { n: progress })
        : t(`${F}.submitting`)

  return (
    <>
      <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="hp-website">Website</label>
        <input
          id="hp-website"
          value={form.website}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          onChange={(event) => setField('website', event.currentTarget.value)}
        />
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="hp-consent"
          className={classNames(
            'flex cursor-pointer items-start gap-3 text-[13.5px] leading-[1.6] text-[#374151]',
            'dark:text-[#D1D5DB]',
          )}
        >
          <input
            {...fieldAttributes('consent', errors.consent)}
            checked={form.consent}
            type="checkbox"
            required
            className="mt-[3px] w-[18px] h-[18px] shrink-0 cursor-pointer rounded accent-[#1AB24F]"
            onChange={(event) => {
              setField('consent', event.currentTarget.checked)
              touch('consent')
            }}
          />
          <span>
            {beforePolicy}
            <RouterLink
              to="/privacy"
              {...{ discover: 'none' }}
              target="_blank"
              className="font-[600] text-[#159447] underline underline-offset-2 dark:text-[#5EE38F]"
              onClick={(event) => event.stopPropagation()}
            >
              {t(`${F}.policy`)}
            </RouterLink>
            {afterPolicy}
          </span>
        </label>
        {errors.consent ? (
          <p id="hp-consent-error" className="mt-1.5 pl-[30px] text-[12.5px] text-[#DC2626] dark:text-[#F87171]">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2 flex flex-col gap-3">
        {message ? (
          <p
            role="alert"
            className={classNames(
              'rounded-xl px-4 py-3 text-[13.5px] leading-[1.6]',
              status === 'invalid'
                ? 'bg-[#FEF2F2] text-[#B91C1C] dark:bg-[#7F1D1D]/30 dark:text-[#FCA5A5]'
                : 'bg-[#FFF7ED] text-[#9A3412] dark:bg-[#7C2D12]/30 dark:text-[#FDBA74]',
            )}
          >
            {status === 'error' ? <strong className="font-[600]">{t(`${F}.result.errorTitle`)}. </strong> : null}{' '}
            {message}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={classNames(
            'group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl',
            'bg-[#1AB24F] px-6 text-[15.5px] font-[600] text-white',
            'shadow-[0_10px_30px_-12px_rgba(26,178,79,0.8)] transition-colors hover:bg-[#16A046]',
            'disabled:cursor-wait disabled:opacity-70',
          )}
        >
          {status === 'submitting' ? (
            <svg viewBox="0 0 24 24" className="w-4 h-4 animate-spin" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          ) : null}{' '}
          {submitLabel}
        </button>
        <p className="text-center text-[12.5px] text-[#6B7280] dark:text-[#A3A3A3]">{t(`${F}.privacyNote`)}</p>
      </div>
    </>
  )
}
