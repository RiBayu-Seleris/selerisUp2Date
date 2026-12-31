import { useState } from 'react'
import Swal from 'sweetalert2'
import Transition from '@/components/motion/Transition'
import { register } from '@/consumeAPI/authApi'
import { useI18n } from '@/i18n'

const SUCCESS_TIMER_MS = 2000

interface RegisterData {
  fullname: string
  email: string
  password: string
  c_password: string
}

interface RegisterModalProps {
  open: boolean
  onClose: () => void
  onOpenLogin: () => void
}

export default function RegisterModal({ open, onClose, onOpenLogin }: RegisterModalProps) {
  const { t } = useI18n()
  const [registerData, setRegisterData] = useState<RegisterData>({
    fullname: '',
    email: '',
    password: '',
    c_password: '',
  })
  const [showPasswordRegister, setShowPasswordRegister] = useState(false)

  const updateRegisterData = (field: keyof RegisterData, value: string) => {
    setRegisterData((current) => ({ ...current, [field]: value }))
  }

  const togglePasswordRegister = () => setShowPasswordRegister((current) => !current)

  const handleRegister = async () => {
    const data = await register({
      name: registerData.fullname,
      email: registerData.email,
      password: registerData.password,
      c_password: registerData.password,
    })

    if (data.status === 200 || data.status === 201) {
      Swal.fire({
        title: t('blog.registerSuccess'),
        text: data.message,
        icon: 'success',
        timer: SUCCESS_TIMER_MS,
        showConfirmButton: false,
      }).then(onOpenLogin)
      return
    }

    Swal.fire({
      title: t('blog.registerFailed'),
      text: data.message,
      icon: 'error',
    })
  }

  return (
    <Transition
      enterActiveClass="animate__animated animate__fadeIn duration-75"
      leaveActiveClass="animate__animated animate__fadeOut duration-75"
    >
      {open ? (
        <div className="fixed z-50 top-0 left-0 w-full h-full bg-[#2F2F2F]/60 px-8 md:px-16 lg:px-0">
          <div className="w-full lg:w-[60%] mx-auto relative top-1/2 -translate-y-1/2 bg-white flex flex-col rounded-xl p-8 space-y-3">
            <div className="relative flex justify-end items-end w-full h-auto text-[#ACACAC] rounded-t-xl">
              <button aria-label="Close Register" onClick={onClose}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  x="0px"
                  y="0px"
                  className="w-[20px] h-[20px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M 4.2382812 2.9882812 A 1.250125 1.250125 0 0 0 3.3671875 5.1347656 L 10.232422 12 L 3.3613281 18.869141 A 1.2512475 1.2512475 0 1 0 5.1308594 20.638672 L 12 13.767578 L 18.865234 20.632812 A 1.250125 1.250125 0 1 0 20.632812 18.865234 L 13.767578 12 L 20.625 5.1425781 A 1.250125 1.250125 0 1 0 18.857422 3.375 L 12 10.232422 L 5.1347656 3.3671875 A 1.250125 1.250125 0 0 0 4.2382812 2.9882812 z" />
                </svg>
              </button>
            </div>
            <div className="w-full h-full flex flex-col space-y-4 lg:space-y-6 items-center justify-center px-12 lg:px-6">
              <div className="w-full h-auto flex flex-col leading-normal">
                <div className="w-full h-auto">
                  <p className="md:text-[32px] lg:text-[38px] font-[500] text-[#195279]">{t('blog.signUp')}</p>
                </div>
                <div className="w-full h-auto">
                  <p className="md:text-[18px] lg:text-[22px] font-[400] tracking-tight text-[#195279]">
                    {t('blog.authSubtitle')}
                  </p>
                </div>
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  handleRegister()
                }}
                className="w-full h-auto flex flex-col space-y-4 lg:space-y-6"
              >
                <div className="w-full h-auto">
                  <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('blog.fullName')}
                  </label>
                  <input
                    required
                    id="fullname"
                    value={registerData.fullname}
                    onChange={(event) => updateRegisterData('fullname', event.target.value)}
                    autoComplete="name"
                    placeholder={t('misc.fullname')}
                    className="w-full pr-10 pl-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2AB857]"
                  />
                </div>
                <div className="w-full h-auto">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('blog.email')}
                  </label>
                  <input
                    required
                    id="email"
                    type="email"
                    value={registerData.email}
                    onChange={(event) => updateRegisterData('email', event.target.value)}
                    autoComplete="email"
                    placeholder="example@email.com"
                    className="w-full pr-10 pl-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2AB857]"
                  />
                </div>
                <div className="w-full h-auto">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('blog.password')}
                  </label>
                  <div className="relative">
                    <input
                      required
                      minLength={8}
                      id="password"
                      type={showPasswordRegister ? 'text' : 'password'}
                      value={registerData.password}
                      onChange={(event) => updateRegisterData('password', event.target.value)}
                      placeholder={t('misc.passwordPlaceholder')}
                      autoComplete="new-password"
                      className="w-full pr-10 pl-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2AB857]"
                    />
                    <button
                      aria-label="Toggle Password Register"
                      type="button"
                      onClick={togglePasswordRegister}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none"
                    >
                      {!showPasswordRegister ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-gray-600"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.5 12s4-7 9.5-7S21.5 12 21.5 12s-4 7-9.5 7S2.5 12 2.5 12z"
                          />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-gray-600"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M10.58 10.58A2.5 2.5 0 0 0 13.42 13.42"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.5 12s4-7 9.5-7c2.1 0 4.06.56 5.64 1.5m2.86 3.5s-1.4 2.46-4.45 4.4"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">{t('blog.passwordHint')}</p>
                </div>
                <button
                  aria-label="Send Register Button"
                  type="submit"
                  className="w-full h-auto bg-[#2AB857] py-1 lg:py-2 rounded-md"
                >
                  <span className="text-[#FFFFFF] text-[18px]">{t('blog.send')}</span>
                </button>
              </form>
              <div className="w-full h-auto flex justify-center items-center cursor-pointer">
                <p>
                  {t('blog.haveAccount')}{' '}
                  <button aria-label="Open Login" onClick={onOpenLogin}>
                    <span className="text-[#2AB857]">{t('blog.signIn')}</span>
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </Transition>
  )
}
