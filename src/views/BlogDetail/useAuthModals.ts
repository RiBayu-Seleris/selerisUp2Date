import { useState } from 'react'
import Swal from 'sweetalert2'
import { useI18n } from '@/i18n'

export function useAuthModals() {
  const { t } = useI18n()
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [showRegisterForm, setShowRegisterForm] = useState(false)

  const openLoginForm = () => {
    setShowLoginForm(true)
    setShowRegisterForm(false)
  }

  const openRegisterForm = () => {
    setShowRegisterForm(true)
    setShowLoginForm(false)
  }

  const closeLoginForm = () => setShowLoginForm(false)

  const closeRegisterForm = () => setShowRegisterForm(false)

  const showSessionExpired = () => {
    Swal.fire({
      title: t('blog.sessionExpired'),
      text: t('blog.sessionExpiredText'),
      icon: 'info',
    }).then(openLoginForm)
  }

  return {
    showLoginForm,
    showRegisterForm,
    openLoginForm,
    openRegisterForm,
    closeLoginForm,
    closeRegisterForm,
    showSessionExpired,
  }
}
