import { useState } from 'react'
import { useLocation } from 'react-router'
import Navlink from '@productComponents/NavLink'
import MenuIconClose from '@/components/icons/CloseIcon'
import Transition from '@/components/motion/Transition'
import { ccMenu } from '@/Data/Products/CreditCover/CCMenu'
import {
  ASSURE_PATH,
  CREDIT_COVER_PATH,
  creditProductMenu,
  defaultProductMenu,
  SELERIS_CREDIT_PATH,
  SHIELD_PATH,
} from '@/Data/Products/productMenus'
import { useI18n } from '@/i18n'
import { useFullPathChange } from '@/router/useFullPathChange'
import { useSidebarStore } from '@/stores/sidebar'
import styles from './Sidebar.module.css'

const MENU_NAV_CLASS = 'w-full flex flex-wrap mt-8 text-lg font-semibold text-gray-800 gap-y-2'

function sidebarTitle(pathname: string) {
  if (pathname === ASSURE_PATH) return 'Assure'
  if (pathname === CREDIT_COVER_PATH) return 'Seleris Credit Cover'
  if (pathname === SHIELD_PATH) return 'Shield'
  if (pathname === SELERIS_CREDIT_PATH) return 'Seleris Credit'
  return ''
}

export default function Sidebar() {
  const { t } = useI18n()
  const location = useLocation()
  const sidebar = useSidebarStore()
  const [isSelerisCredit] = useState(() => location.pathname === SELERIS_CREDIT_PATH)
  const isCreditCover = location.pathname === CREDIT_COVER_PATH
  const productMenu = isCreditCover ? ccMenu : defaultProductMenu

  useFullPathChange(() => sidebar.close())

  const closeForCreditCover = () => {
    if (isCreditCover) sidebar.close()
  }

  return (
    <Transition name="fade" classes={styles}>
      {sidebar.isOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col transition-all duration-300 overflow-y-auto">
          <div className="absolute inset-0 bg-black/50" onClick={() => sidebar.close()} />
          <Transition name="slide" appear classes={styles}>
            <div className="ml-auto w-full h-auto px-4 pt-6">
              <div className="w-full h-full bg-white dark:bg-[#17181A] relative z-50 flex flex-col items-center py-6 px-5 rounded-xl">
                <div className="flex flex-row w-full h-auto justify-between items-center">
                  <div className="w-[80%] h-auto">
                    <p className="text-[#195279] dark:text-[#FAFAFA] font-semibold text-md md:text-[1.7rem]">
                      {sidebarTitle(location.pathname)}
                    </p>
                  </div>
                  <div className="w-[20%] h-auto flex justify-end">
                    <button
                      aria-label="Sidebar Close Product"
                      type="button"
                      id="sidebar-button"
                      onClick={() => sidebar.close()}
                      className="ml-auto text-2xl font-bold text-gray-700 hover:text-black dark:text-[#FAFAFA]"
                    >
                      <MenuIconClose />
                    </button>
                  </div>
                </div>
                {isSelerisCredit ? (
                  <nav className={MENU_NAV_CLASS}>
                    {creditProductMenu.map((menuDefault, index) => (
                      <div className="w-full h-auto" key={index}>
                        <Navlink className="text-[11pt]" href={menuDefault.href}>
                          {t(menuDefault.labelKey)}
                        </Navlink>
                      </div>
                    ))}
                  </nav>
                ) : (
                  <nav className={MENU_NAV_CLASS}>
                    {productMenu.map((menuDefault, index) => (
                      <div className="w-full h-auto" key={index} onClick={closeForCreditCover}>
                        <Navlink className="text-[11pt]" href={menuDefault.href}>
                          {t(menuDefault.labelKey)}
                        </Navlink>
                      </div>
                    ))}
                    {isCreditCover ? (
                      <a
                        href="/book-a-demo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 w-full inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-lg bg-[#E84C7F] text-white text-[14px] font-medium"
                      >
                        {t('products.shared.bookDemo')}
                      </a>
                    ) : null}
                  </nav>
                )}
              </div>
            </div>
          </Transition>
        </div>
      ) : null}
    </Transition>
  )
}
