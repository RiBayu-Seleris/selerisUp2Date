import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import type { AxiosError } from 'axios'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { SENTRIS_BASE_URL } from '@/consumeAPI/workshopsApi'
import { getLocale, translate, useI18n } from '@/i18n'
import { blank, normalizePhone, validateFields, VALIDATED_FIELDS } from './useWorkshopRegistration/validation'
import type { WorkshopRegistrationField, WorkshopRegistrationValues } from './useWorkshopRegistration/validation'

export { PARTICIPANT_CATEGORIES, PROOF_ACCEPT, normalizePhone } from './useWorkshopRegistration/validation'
export type { WorkshopRegistrationField, WorkshopRegistrationValues } from './useWorkshopRegistration/validation'

const MIN_FILL_MS = 3000

export type WorkshopFormStatus = 'idle' | 'invalid' | 'submitting' | 'success' | 'error'

type Notice = { key: string } | { text: string }

interface RegistrationResponse {
  data?: { registration_code?: string }
}

interface RegistrationErrorResponse {
  errors?: Record<string, string | string[]>
}

const toFormData = (payload: Record<string, string | number | boolean | null>, file: File): FormData => {
  const body = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value === null || value === undefined) return
    if (typeof value === 'boolean') body.append(key, value ? '1' : '0')
    else body.append(key, String(value))
  })
  body.append('payment_proof', file)
  return body
}

export function useWorkshopRegistration(workshop: Workshop) {
  const { t, locale } = useI18n()
  const [fields, setFields] = useState(blank)
  const { form, errors } = fields
  const [status, setStatus] = useState<WorkshopFormStatus>('idle')
  const [notice, setNotice] = useState<Notice | null>(null)
  const [submittedName, setSubmittedName] = useState('')
  const [registrationCode, setRegistrationCode] = useState('')
  const [paidSubmission, setPaidSubmission] = useState(false)
  const [progress, setProgress] = useState(0)
  const startedAt = useRef(0)
  const currentStatus = useRef(status)
  const previousLocale = useRef(locale)
  const mounted = useRef(false)
  const hasPayment = Boolean(workshop.payment)
  const message = notice && 'key' in notice ? t(notice.key) : notice?.text || ''

  useEffect(() => {
    startedAt.current = Date.now()
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    if (previousLocale.current === locale) return
    previousLocale.current = locale
    setFields((current) => ({
      ...current,
      errors: validateFields(Object.keys(current.errors) as WorkshopRegistrationField[], current, t, hasPayment),
    }))
  }, [hasPayment, locale, t])

  const updateStatus = (value: WorkshopFormStatus) => {
    currentStatus.current = value
    setStatus(value)
  }

  const setField = <Field extends keyof WorkshopRegistrationValues>(
    field: Field,
    value: WorkshopRegistrationValues[Field],
  ) => setFields((current) => ({ ...current, form: { ...current.form, [field]: value } }))

  const touch = (field: WorkshopRegistrationField) =>
    setFields((current) => ({
      ...current,
      touched: new Set(current.touched).add(field),
      errors: validateFields([field], current, t, hasPayment),
    }))

  const revalidate = (field: WorkshopRegistrationField) =>
    setFields((current) =>
      current.touched.has(field) || current.errors[field]
        ? { ...current, errors: validateFields([field], current, t, hasPayment) }
        : current,
    )

  const reset = () => {
    setFields(blank())
    updateStatus('idle')
    setNotice(null)
    setRegistrationCode('')
    setPaidSubmission(false)
    setProgress(0)
    startedAt.current = Date.now()
  }

  const succeed = (name: string, code = '', paid = false) => {
    setSubmittedName(name)
    setRegistrationCode(code)
    setPaidSubmission(paid)
    updateStatus('success')
    setNotice(null)
  }

  const submit = async (): Promise<WorkshopRegistrationField | null> => {
    if (currentStatus.current === 'submitting') return null
    setNotice(null)

    if (!workshop.registration.isOpen) {
      updateStatus('error')
      setNotice({
        key: workshop.registration.status === 'full' ? 'workshop.form.result.full' : 'workshop.form.result.closed',
      })
      return null
    }

    const validatedErrors = validateFields(VALIDATED_FIELDS, fields, t, hasPayment)
    setFields((current) => ({ ...current, touched: new Set(VALIDATED_FIELDS), errors: validatedErrors }))
    const firstInvalid = VALIDATED_FIELDS.find((field) => validatedErrors[field])
    if (firstInvalid) {
      updateStatus('invalid')
      setNotice({ key: 'workshop.form.errors.summary' })
      return firstInvalid
    }

    const name = form.fullName.trim()
    if (form.website || Date.now() - startedAt.current < MIN_FILL_MS) {
      succeed(name, '', hasPayment)
      return null
    }

    updateStatus('submitting')
    setProgress(0)

    const payload = {
      workshop_slug: workshop.slug,
      workshop_name: workshop.name,
      full_name: name,
      email: form.email.trim().toLowerCase(),
      whatsapp: normalizePhone(form.whatsapp),
      organization: form.organization.trim(),
      job_title: form.jobTitle.trim(),
      participant_category: form.category,
      participant_category_other: form.category === 'other' ? form.categoryOther.trim() : null,
      participation_type: form.participation,
      team_size: form.participation === 'team' ? Number(form.teamSize) : null,
      consent: true,
      locale,
      source_url: window.location.href,
    }

    try {
      const response = await axios.post<RegistrationResponse>(
        `${SENTRIS_BASE_URL}${workshop.registration.endpoint}`,
        hasPayment ? toFormData(payload, form.paymentProof!) : payload,
        {
          headers: { Accept: 'application/json', 'Accept-Language': locale },
          onUploadProgress: hasPayment
            ? (event) => {
                if (mounted.current && event.total) setProgress(Math.round((event.loaded / event.total) * 100))
              }
            : undefined,
        },
      )
      if (mounted.current) succeed(name, response?.data?.data?.registration_code || '', hasPayment)
    } catch (error) {
      if (!mounted.current) return null
      const response = (error as AxiosError<RegistrationErrorResponse>).response
      const code = response?.status
      updateStatus('error')
      if (code === 404 || code === 405) {
        setNotice({ key: 'workshop.form.result.notAvailable' })
      } else if (code === 413) {
        setNotice({ key: 'workshop.form.errors.proofSize' })
        const proofError = translate(getLocale(), 'workshop.form.errors.proofSize')
        setFields((current) => ({ ...current, errors: { ...current.errors, paymentProof: proofError } }))
      } else if (code === 422) {
        const list = response?.data?.errors
        setNotice(list ? { text: Object.values(list).flat().join(' ') } : { key: 'workshop.form.errors.summary' })
      } else if (code === 429) {
        setNotice({ key: 'workshop.form.result.tooMany' })
      } else {
        setNotice({ key: 'workshop.form.result.errorText' })
      }
    }
    return null
  }

  return {
    form,
    errors,
    status,
    message,
    submittedName,
    registrationCode,
    paidSubmission,
    progress,
    setField,
    touch,
    revalidate,
    submit,
    reset,
  }
}
