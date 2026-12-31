import { useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import type { CountryOption } from '@/components/reusable/CountrySelect'
import type { ProductOption } from '@/components/reusable/ProductSelect'
import { useI18n } from '@/i18n'

const BASE_URL = import.meta.env.VITE_API_URL
const CONFIRM_BUTTON_COLOR = '#2AB857'

const NEGARA_AWAL: CountryOption = {
  name: 'Indonesia',
  code: 'ID',
  flag: 'https://flagcdn.com/w40/id.png',
}

export interface BookDemoForm {
  firstName: string
  lastName: string
  company: string
  jobTitle: string
  email: string
  country: CountryOption | null
  product: ProductOption | null
  message: string
}

type ValidationErrors = Record<string, string[]>

function kosong(): BookDemoForm {
  return {
    firstName: '',
    lastName: '',
    company: '',
    jobTitle: '',
    email: '',
    country: { ...NEGARA_AWAL },
    product: null,
    message: '',
  }
}

export function useBookDemoForm() {
  const { t } = useI18n()
  const [form, setForm] = useState<BookDemoForm>(kosong)
  const [mengirim, setMengirim] = useState(false)

  const updateForm = <Field extends keyof BookDemoForm>(field: Field, value: BookDemoForm[Field]) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const errorText = (error: unknown) => {
    const response = axios.isAxiosError(error) ? error.response : undefined
    const status = response?.status
    if (status === 404 || status === 405) return t('bookDemo.notAvailableText')
    if (status === 429) return t('bookDemo.tooManyText')
    if (status !== 422) return t('bookDemo.errorText')
    const daftar = (response?.data as { errors?: ValidationErrors } | undefined)?.errors
    return daftar ? Object.values(daftar).flat().join(' ') : t('bookDemo.incompleteText')
  }

  const kirim = async () => {
    if (!form.firstName.trim() || !form.email.trim() || !form.product?.id) {
      Swal.fire({
        icon: 'warning',
        title: t('bookDemo.incompleteTitle'),
        text: t('bookDemo.incompleteText'),
        confirmButtonColor: CONFIRM_BUTTON_COLOR,
      })
      return
    }

    try {
      setMengirim(true)

      await axios.post(
        `${BASE_URL}/api/v1/app/demo-requests`,
        {
          first_name: form.firstName.trim(),
          last_name: form.lastName.trim() || null,
          email: form.email.trim(),
          company: form.company.trim() || null,
          job_title: form.jobTitle.trim() || null,
          country_code: form.country?.code ?? null,
          country_name: form.country?.name ?? null,
          product_id: form.product.id,
          product_name: form.product.name,
          message: form.message.trim() || null,
        },
        { headers: { Accept: 'application/json' } },
      )

      Swal.fire({
        icon: 'success',
        title: t('bookDemo.successTitle'),
        text: t('bookDemo.successText'),
        confirmButtonColor: CONFIRM_BUTTON_COLOR,
      })
      setForm(kosong())
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: t('bookDemo.errorTitle'),
        text: errorText(error),
        confirmButtonColor: CONFIRM_BUTTON_COLOR,
      })
    } finally {
      setMengirim(false)
    }
  }

  return { form, updateForm, mengirim, kirim }
}
