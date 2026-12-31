import type { Dispatch, SetStateAction } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import { getLocale, translate } from '@/i18n'
import { createStore, useStoreValue } from '@/stores/createStore'

interface ContactForm {
  name: string
  email: string
  message: string
}

interface ContactFormState {
  form: ContactForm
  mengirim: boolean
}

interface ContactError {
  response?: {
    status?: number
    data?: { errors?: Record<string, string | string[]> }
  }
}

interface ContactFormApi extends ContactFormState {
  setForm: Dispatch<SetStateAction<ContactForm>>
  kirim: () => Promise<void>
}

const BASE_URL = import.meta.env.VITE_API_URL
const emptyForm: ContactForm = { name: '', email: '', message: '' }
const contactFormStore = createStore<ContactFormState>({ form: emptyForm, mengirim: false })

const t = (key: string) => translate(getLocale(), key)

const setForm: ContactFormApi['setForm'] = (update) => {
  const form = typeof update === 'function' ? update(contactFormStore.getState().form) : update
  contactFormStore.setState({ form })
}

async function kirim(): Promise<void> {
  const { form } = contactFormStore.getState()
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    void Swal.fire({
      icon: 'warning',
      title: t('contact.incompleteTitle'),
      text: t('contact.incompleteText'),
      confirmButtonColor: '#2AB857',
    })
    return
  }

  try {
    contactFormStore.setState({ mengirim: true })

    await axios.post(
      `${BASE_URL}/api/v1/app/contacts`,
      {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      },
      { headers: { Accept: 'application/json' } },
    )

    void Swal.fire({
      icon: 'success',
      title: t('contact.successTitle'),
      text: t('contact.successText'),
      confirmButtonColor: '#2AB857',
    })
    setForm({ ...emptyForm })
  } catch (error) {
    const response = (error as ContactError).response
    const status = response?.status
    let text = t('contact.errorText')

    if (status === 404 || status === 405) {
      text = t('contact.notAvailableText')
    } else if (status === 422) {
      const errors = response?.data?.errors
      text = errors ? Object.values(errors).flat().join(' ') : t('contact.incompleteText')
    } else if (status === 429) {
      text = t('contact.tooManyText')
    }

    void Swal.fire({
      icon: 'error',
      title: t('contact.errorTitle'),
      text,
      confirmButtonColor: '#2AB857',
    })
  } finally {
    contactFormStore.setState({ mengirim: false })
  }
}

export function useContactForm(): ContactFormApi {
  const state = useStoreValue(contactFormStore, (currentState) => currentState)
  return { ...state, setForm, kirim }
}
