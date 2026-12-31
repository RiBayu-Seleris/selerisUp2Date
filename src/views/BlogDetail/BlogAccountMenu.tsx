import { useState } from 'react'
import Swal from 'sweetalert2'
import ArrowDown from '@/components/icons/ArrowDown'
import { logout, useUser } from '@/consumeAPI/authApi'
import { useI18n } from '@/i18n'

const SUCCESS_TIMER_MS = 2000

export default function BlogAccountMenu() {
  const { t } = useI18n()
  const user = useUser()
  const [isAccountDropdown, setIsAccountDropdown] = useState(false)

  const toggleDropdown = () => setIsAccountDropdown((current) => !current)

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: t('blog.logoutConfirm'),
      text: t('blog.logoutConfirmText'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: t('blog.logoutYes'),
      cancelButtonText: t('blog.logoutCancel'),
    })
    if (!result.isConfirmed) return

    await logout()
    Swal.fire({
      title: t('blog.logoutSuccess'),
      icon: 'success',
      timer: SUCCESS_TIMER_MS,
      showConfirmButton: false,
    }).then(() => window.location.reload())
  }

  return (
    <div className="w-full lg:w-[40%] h-auto flex justify-end mb-8">
      <div className="w-full flex flex-row justify-end">
        <div className="relative w-full h-auto flex flex-row justify-end">
          <div className="relative w-[30%] h-auto pt-0 flex justify-end">
            <button
              aria-label="Toggle Dropdown"
              onClick={toggleDropdown}
              className="w-7 h-7 p-1 text-[#195279] dark:text-white"
            >
              <ArrowDown />
            </button>
            {isAccountDropdown ? (
              <button
                aria-label="Logout"
                onClick={handleLogout}
                className="absolute w-full h-auto border-[1px] top-8 lg:top-8 right-0 transition-all duration-500 bg-white dark:bg-[#17181A] dark:shadow-white rounded-lg"
              >
                <div className="w-full h-full flex justify-center items-center py-2 lg:py-3.5">
                  <p className="text-[14px] text-[#195279] dark:text-[#FAFAFA]">{t('blog.logout')}</p>
                </div>
              </button>
            ) : null}
          </div>
          <div className="w-auto h-auto flex flex-col justify-between pl-2 lg:px-2">
            <div className="w-full flex justify-end">
              <p className="text-[16px] text-[#195279] dark:text-white font-[400] text-end">{user}</p>
            </div>
            <div className="w-full flex justify-end">
              <p className="text-[16px] text-[#B8B8B8] font-[400]">{t('blog.account')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
