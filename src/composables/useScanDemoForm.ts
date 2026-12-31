import { useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { useI18n } from '@/i18n'

const BASE_URL = import.meta.env.VITE_API_URL

export interface ScanDemoForm {
  firstName: string
  businessEmail: string
  companyName: string
  goals: string
  deviceId: string
  agreeMarketing: boolean
}

type ValidationErrors = Record<string, string[]>

export function useScanDemoForm() {
  const { t } = useI18n()
  const [mengirim, setMengirim] = useState(false)

  const kirim = async (form: ScanDemoForm) => {
    try {
      setMengirim(true)

      await axios.post(
        `${BASE_URL}/api/v1/app/scan-demos`,
        {
          first_name: form.firstName.trim(),
          business_email: form.businessEmail.trim(),
          company_name: form.companyName.trim() || null,
          goals: form.goals.trim() || null,
          agree_marketing: !!form.agreeMarketing,
          device_id: form.deviceId || null,
        },
        { headers: { Accept: 'application/json' } },
      )

      return true
    } catch (error) {
      const response = axios.isAxiosError(error) ? error.response : undefined
      const status = response?.status

      if (status === 422 || status === 429) {
        const daftar = (response?.data as { errors?: ValidationErrors } | undefined)?.errors
        let text = t('contact.incompleteText')
        if (status === 429) text = t('contact.tooManyText')
        else if (daftar) text = Object.values(daftar).flat().join(' ')

        Swal.fire({
          icon: status === 429 ? 'warning' : 'error',
          title: t('contact.errorTitle'),
          text,
          confirmButtonColor: '#2AB857',
        })

        return false
      }

      console.error('Gagal mengirim permintaan demo scan:', error)

      return true
    } finally {
      setMengirim(false)
    }
  }

  return { mengirim, kirim }
}
