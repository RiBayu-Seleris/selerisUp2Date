import type { TranslateFunction } from '@/i18n'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?\d{9,15}$/
const PROOF_MAX_BYTES = 5 * 1024 * 1024
const PROOF_TYPES = ['image/jpeg', 'image/png', 'application/pdf']
const PROOF_EXT = /\.(jpe?g|png|pdf)$/i

export const PROOF_ACCEPT = 'image/jpeg,image/png,application/pdf,.jpg,.jpeg,.png,.pdf'

export const PARTICIPANT_CATEGORIES = [
  'actuary',
  'underwriter',
  'insurer',
  'broker',
  'tpa',
  'consultant',
  'corporate',
  'other',
]

export interface WorkshopRegistrationValues {
  fullName: string
  email: string
  whatsapp: string
  organization: string
  jobTitle: string
  category: string
  categoryOther: string
  participation: 'individual' | 'team'
  teamSize: string
  paymentProof: File | null
  consent: boolean
  website: string
}

export type WorkshopRegistrationField = Exclude<keyof WorkshopRegistrationValues, 'participation' | 'website'>
type FieldErrors = Partial<Record<WorkshopRegistrationField, string>>
type ValidationRule = (form: WorkshopRegistrationValues, translate: TranslateFunction, hasPayment: boolean) => string

export interface RegistrationFields {
  form: WorkshopRegistrationValues
  errors: FieldErrors
  touched: Set<WorkshopRegistrationField>
}

export const blank = (): RegistrationFields => ({
  form: {
    fullName: '',
    email: '',
    whatsapp: '',
    organization: '',
    jobTitle: '',
    category: '',
    categoryOther: '',
    participation: 'individual',
    teamSize: '',
    paymentProof: null,
    consent: false,
    website: '',
  },
  errors: {},
  touched: new Set(),
})

export const normalizePhone = (value: unknown): string => String(value || '').replace(/[\s\-().]/g, '')

const rules: Record<WorkshopRegistrationField, ValidationRule> = {
  fullName: (form, t) => (form.fullName.trim().length >= 2 ? '' : t('workshop.form.errors.required')),
  email: (form, t) => {
    const email = form.email.trim()
    if (!email) return t('workshop.form.errors.required')
    return EMAIL_RE.test(email) ? '' : t('workshop.form.errors.email')
  },
  whatsapp: (form, t) => {
    const phone = normalizePhone(form.whatsapp)
    if (!phone) return t('workshop.form.errors.required')
    if (!PHONE_RE.test(phone)) return t('workshop.form.errors.phone')
    if (phone.startsWith('0') && !phone.startsWith('08')) return t('workshop.form.errors.phone')
    return ''
  },
  organization: (form, t) => (form.organization.trim() ? '' : t('workshop.form.errors.required')),
  jobTitle: (form, t) => (form.jobTitle.trim() ? '' : t('workshop.form.errors.required')),
  category: (form, t) => (PARTICIPANT_CATEGORIES.includes(form.category) ? '' : t('workshop.form.errors.required')),
  categoryOther: (form, t) =>
    form.category !== 'other' || form.categoryOther.trim() ? '' : t('workshop.form.errors.required'),
  teamSize: (form, t) => {
    if (form.participation !== 'team') return ''
    const teamSize = Number(form.teamSize)
    return Number.isInteger(teamSize) && teamSize >= 2 && teamSize <= 500 ? '' : t('workshop.form.errors.teamSize')
  },
  paymentProof: (form, t, hasPayment) => {
    if (!hasPayment) return ''
    const file = form.paymentProof
    if (!file) return t('workshop.form.errors.proofRequired')
    if (!PROOF_TYPES.includes(file.type) && !PROOF_EXT.test(file.name || '')) return t('workshop.form.errors.proofType')
    return file.size > PROOF_MAX_BYTES ? t('workshop.form.errors.proofSize') : ''
  },
  consent: (form, t) => (form.consent ? '' : t('workshop.form.errors.consent')),
}

export const VALIDATED_FIELDS = Object.keys(rules) as WorkshopRegistrationField[]

export function validateFields(
  fields: WorkshopRegistrationField[],
  current: RegistrationFields,
  t: TranslateFunction,
  hasPayment: boolean,
): FieldErrors {
  const errors = { ...current.errors }
  for (const field of fields) {
    const error = rules[field](current.form, t, hasPayment)
    if (error) errors[field] = error
    else delete errors[field]
  }
  return errors
}
