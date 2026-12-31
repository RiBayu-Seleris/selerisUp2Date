import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent, HTMLAttributes, Ref } from 'react'
import { useWorkshopInfo } from '@/composables/useWorkshopInfo'
import { useWorkshopRegistration } from '@/composables/useWorkshopRegistration'
import type { WorkshopRegistrationField, WorkshopFormStatus } from '@/composables/useWorkshopRegistration'
import type { Workshop, WorkshopBankAccount } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import PaymentDetails from './WorkshopRegisterForm/PaymentDetails'
import PaymentProof from './WorkshopRegisterForm/PaymentProof'
import RegistrationActions from './WorkshopRegisterForm/RegistrationActions'
import RegistrationFields from './WorkshopRegisterForm/RegistrationFields'
import RegistrationSuccess from './WorkshopRegisterForm/RegistrationSuccess'

export interface WorkshopRegisterFormHandle {
  status: WorkshopFormStatus
}

export interface WorkshopRegisterFormProps extends HTMLAttributes<HTMLDivElement> {
  workshop: Workshop
  onDone?: () => void
  ref?: Ref<WorkshopRegisterFormHandle>
}

const F = 'workshop.form'

export default function WorkshopRegisterForm(props: WorkshopRegisterFormProps) {
  const { workshop, onDone, ref, className, ...attributes } = props
  const { t } = useI18n()
  const registration = useWorkshopRegistration(workshop)
  const {
    form,
    errors,
    status,
    submittedName,
    registrationCode,
    paidSubmission,
    setField,
    touch,
    revalidate,
    submit,
    reset,
  } = registration
  const { priceLabel } = useWorkshopInfo(workshop)
  const { payment } = workshop

  const [copied, setCopied] = useState(-1)
  const copyTimer = useRef(0)
  const mounted = useRef(false)
  const proofInput = useRef<HTMLInputElement>(null)
  const [proofPreview, setProofPreview] = useState('')
  const previewUrl = useRef('')
  const [dragging, setDragging] = useState(false)
  const successPanel = useRef<HTMLDivElement>(null)
  const [focusRequest, setFocusRequest] = useState<{ field: WorkshopRegistrationField } | null>(null)

  useImperativeHandle(ref, () => ({ status }), [status])

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      window.clearTimeout(copyTimer.current)
      copyTimer.current = 0
      if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
      previewUrl.current = ''
    }
  }, [])

  useLayoutEffect(() => {
    if (focusRequest) document.getElementById(`hp-${focusRequest.field}`)?.focus()
  }, [focusRequest])

  useLayoutEffect(() => {
    if (status === 'success') successPanel.current?.focus()
  }, [status])

  const copyNumber = async (account: WorkshopBankAccount, index: number) => {
    const value = account.number.replace(/\D/g, '') || account.number
    try {
      await navigator.clipboard.writeText(value)
      if (!mounted.current) return
      setCopied(index)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(-1), 1600)
    } catch {
      if (!mounted.current) return
      const target = document.getElementById(`hp-account-${index}`)
      const selection = window.getSelection()
      if (!target || !selection) return
      const range = document.createRange()
      range.selectNodeContents(target)
      selection.removeAllRanges()
      selection.addRange(range)
    }
  }

  const updateProofPreview = (file: File | null) => {
    if (file === form.paymentProof) return
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current)
    previewUrl.current = file && /^image\/(jpeg|png)$/.test(file.type) ? URL.createObjectURL(file) : ''
    setProofPreview(previewUrl.current)
  }

  const setProof = (file: File | null) => {
    setField('paymentProof', file)
    if (proofInput.current) proofInput.current.value = ''
    if (file) touch('paymentProof')
    else revalidate('paymentProof')
    updateProofPreview(file)
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const invalid = await submit()
    if (invalid && mounted.current) setFocusRequest({ field: invalid })
  }

  const registerAgain = () => {
    reset()
    updateProofPreview(null)
    setFocusRequest({ field: 'fullName' })
  }

  return (
    <div className={classNames('relative', className)} {...attributes}>
      {status === 'success' ? (
        <RegistrationSuccess
          ref={successPanel}
          submittedName={submittedName}
          registrationCode={registrationCode}
          paidSubmission={paidSubmission}
          format={workshop.event.format}
          onRegisterAgain={registerAgain}
          onDone={onDone}
        />
      ) : !workshop.registration.isOpen ? (
        <div
          className={classNames(
            'flex h-full items-center justify-center py-16 text-center text-[16px] font-[500]',
            'text-[#4B5563] dark:text-[#A3A3A3]',
          )}
        >
          {workshop.registration.status === 'full' ? t(`${F}.result.full`) : t(`${F}.result.closed`)}
        </div>
      ) : (
        <form noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5" onSubmit={onSubmit}>
          <RegistrationFields registration={registration} />
          {payment ? (
            <>
              <PaymentDetails
                payment={payment}
                price={workshop.event.price}
                priceLabel={priceLabel}
                form={form}
                copied={copied}
                onCopyNumber={copyNumber}
              />
              <PaymentProof
                file={form.paymentProof}
                proofInput={proofInput}
                preview={proofPreview}
                error={errors.paymentProof}
                dragging={dragging}
                onProofChange={setProof}
                onDraggingChange={setDragging}
              />
            </>
          ) : null}
          <RegistrationActions registration={registration} />
        </form>
      )}
    </div>
  )
}
