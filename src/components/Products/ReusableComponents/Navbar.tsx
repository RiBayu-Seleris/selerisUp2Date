import type { Ref } from 'react'
import { useLocation } from 'react-router'
import MenuNav from '@productComponents/MenuNav'
import MenuIcon from '@/components/icons/MenuIcon'
import LanguageSwitcher from '@/components/reusable/LanguageSwitcher'
import RouterLink from '@/components/RouterLink'
import { useProductLogo } from '@/Data/Products/useProductLogo'
import { ASSURE_PATH, CREDIT_COVER_PATH, SHIELD_PATH } from '@/Data/Products/productMenus'
import { useFullPathChange } from '@/router/useFullPathChange'
import { useSidebarStore } from '@/stores/sidebar'

export interface NavbarProps {
  ref?: Ref<HTMLDivElement>
}

function logoLinkForPath(pathname: string) {
  if (pathname === CREDIT_COVER_PATH) return CREDIT_COVER_PATH
  if (pathname === SHIELD_PATH) return SHIELD_PATH
  if (pathname === ASSURE_PATH) return ASSURE_PATH
  return pathname
}

export default function Navbar({ ref }: NavbarProps) {
  const location = useLocation()
  const sidebarStore = useSidebarStore()
  const { logo } = useProductLogo()
  const logoLink = logoLinkForPath(location.pathname)

  useFullPathChange(() => sidebarStore.close())

  return (
    <div
      ref={ref}
      className="relative flex justify-center w-full h-auto items-center max-w-[1440px] mx-auto px-10 md:px-14 xl:px-16 xls:px-20 pt-4 md:pt-6 xl:pt-8"
    >
      <div className="hidden lg:grid grid-cols-12 w-full h-auto">
        <div className="col-span-1 h-full">
          <RouterLink to={logoLink} className="w-full h-full">
            <div className="flex w-full h-full items-center">
              {logo ? <img src={logo} alt="Logo" className="w-full h-auto object-contain" /> : null}
            </div>
          </RouterLink>
        </div>
        <div className="flex items-center col-span-10 h-auto">
          <div className="flex w-full h-auto">
            <nav className="hidden lg:flex items-center w-full justify-center content-center h-auto">
              <div className="w-auto h-full border-[0.5px] rounded-[40px] bg-[#FFFDFD]/30 backdrop-filter backdrop-blur-xl bg-opacity-10 py-3 px-10">
                <MenuNav />
              </div>
            </nav>
          </div>
        </div>
        <div className="flex items-center justify-end col-span-1 h-auto">
          <LanguageSwitcher />
        </div>
      </div>
      <div className="w-full h-auto flex lg:hidden flex-row justify-between">
        <RouterLink to={logoLink} className="w-[40%] h-auto flex">
          {logo ? <img src={logo} alt="Logo" className="w-[80px] h-[56px] object-contain" /> : null}
        </RouterLink>
        <div className="w-[60%] h-auto flex items-center flex-row justify-end gap-3">
          <LanguageSwitcher />
          <div className="w-auto md:w-[15%] h-auto flex items-center justify-end">
            <button
              aria-label="Open Sidebar Page Product"
              type="button"
              id="sidebar-button"
              className="bg-white p-2 rounded-lg shadow-md text-[#1AB24F]"
              onClick={() => sidebarStore.open()}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
