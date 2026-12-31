import { useState } from 'react'
import Swal from 'sweetalert2'
import Transition from '@/components/motion/Transition'
import { login } from '@/consumeAPI/authApi'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

const SUCCESS_TIMER_MS = 2000

interface LoginData {
  email: string
  password: string
}

interface LoginModalProps {
  open: boolean
  onClose: () => void
  onOpenRegister: () => void
}

export default function LoginModal({ open, onClose, onOpenRegister }: LoginModalProps) {
  const { t } = useI18n()
  const [loginData, setLoginData] = useState<LoginData>({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState(false)

  const updateLoginData = (field: keyof LoginData, value: string) => {
    setLoginData((current) => ({ ...current, [field]: value }))
  }

  const togglePassword = () => setShowPassword((current) => !current)

  const handleLogin = async () => {
    const data = await login({ email: loginData.email, password: loginData.password })
    if (!data?.success) {
      setLoginError(true)
      return
    }
    setLoginError(false)
    Swal.fire({
      title: t('blog.loginSuccess'),
      text: t('blog.loginSuccessText'),
      icon: 'success',
      timer: SUCCESS_TIMER_MS,
      showConfirmButton: false,
    }).then(onClose)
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
              <button aria-label="Close Login Modal" onClick={onClose}>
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
            <div className="w-full h-full flex flex-col space-y-4 lg:space-y-4 items-center justify-center px-12 lg:px-6">
              <div className="w-full h-auto flex flex-col leading-normal">
                <div className="w-full h-auto">
                  <p className="md:text-[32px] lg:text-[38px] font-[500] text-[#195279]">{t('blog.signIn')}</p>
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
                  handleLogin()
                }}
                className="w-full h-auto flex flex-col space-y-4 lg:space-y-4"
              >
                <div className="w-full h-auto">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('blog.email')}
                  </label>
                  <input
                    type="email"
                    required
                    id="email"
                    value={loginData.email}
                    onChange={(event) => updateLoginData('email', event.target.value)}
                    autoComplete="email"
                    placeholder="example@email.com"
                    className={classNames(
                      'w-full pr-10 pl-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2AB857]',
                      { 'border-red-500 focus:ring-red-500': loginError },
                    )}
                  />
                </div>
                <div className="w-full h-auto">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    {t('blog.password')}
                  </label>
                  <div className="relative">
                    <input
                      required
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(event) => updateLoginData('password', event.target.value)}
                      placeholder={t('misc.passwordPlaceholder')}
                      autoComplete="current-password"
                      className={classNames(
                        'w-full pr-10 pl-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-0 focus:ring-[#2AB857]',
                        { 'border-red-500 focus:ring-red-500': loginError },
                      )}
                    />
                    <button
                      aria-label="Toggle Password"
                      type="button"
                      onClick={togglePassword}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none"
                    >
                      {!showPassword ? (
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
                </div>
                <div className="w-full h-auto flex justify-end">
                  <p className="md:text-[14px] lg:text-[16px] hover:underline cursor-pointer hover:text-[#2AB857]">
                    {t('blog.forgotPassword')}
                  </p>
                </div>
                {loginError ? (
                  <div className="w-full h-auto flex justify-center animate__animated animate__fadeIn duration-300">
                    <p className="text-red-500 font-[500]">{t('blog.loginInvalid')}</p>
                  </div>
                ) : null}
                <button
                  aria-label="Login Button"
                  type="submit"
                  className="w-full h-auto bg-[#2AB857] py-1 lg:py-2 rounded-md"
                >
                  <span className="text-[#FFFFFF] text-[18px]">{t('blog.send')}</span>
                </button>
              </form>
              <div className="w-full h-auto flex justify-center items-center cursor-pointer">
                <p>
                  {t('blog.noAccount')}{' '}
                  <button aria-label="Open Register" onClick={onOpenRegister}>
                    <span className="text-[#2AB857]">{t('blog.signUp')}</span>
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
