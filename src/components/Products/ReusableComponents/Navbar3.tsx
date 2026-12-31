import type { Ref } from 'react'
import { useLocation } from 'react-router'
import MenuNav from '@productComponents/MenuNav'
import MenuIcon from '@/components/icons/MenuIcon'
import LanguageSwitcher from '@/components/reusable/LanguageSwitcher'
import RouterLink from '@/components/RouterLink'
import { useProductLogo } from '@/Data/Products/useProductLogo'
import { SELERIS_CREDIT_PATH } from '@/Data/Products/productMenus'
import { useFullPathChange } from '@/router/useFullPathChange'
import { useSidebarStore } from '@/stores/sidebar'

export interface Navbar3Props {
  ref?: Ref<HTMLDivElement>
}

function logoLinkForPath(pathname: string) {
  if (pathname === SELERIS_CREDIT_PATH) return SELERIS_CREDIT_PATH
  return pathname
}

export default function Navbar3({ ref }: Navbar3Props) {
  const location = useLocation()
  const sidebarStore = useSidebarStore()
  const { logo } = useProductLogo()
  const logoLink = logoLinkForPath(location.pathname)

  useFullPathChange(() => sidebarStore.close())

  return (
    <div
      ref={ref}
      className="relative flex justify-center w-full h-auto items-center max-w-[1440px] mx-auto px-8 md:px-14 lg:px-28 xl:px-32 xls:px-48 pt-4 md:pt-6 xl:pt-8"
    >
      <div className="hidden relative lg:flex flex-row w-full h-auto bg-[#FFFFFF] px-10 py-1.5 rounded-[40px] border-[#E9EAEC] border-[1px] shadow-[0px_18px_32px_0px_rgba(0,0,0,0.06)]">
        <RouterLink to={logoLink} className="absolute w-auto h-full left-10 top-0 py-3">
          {logo ? <img src={logo} alt="Logo" className="w-full h-full object-contain" /> : null}
        </RouterLink>
        <div className="w-full h-full py-3">
          <MenuNav />
        </div>
        <div className="absolute right-10 top-0 h-full flex items-center">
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
              aria-label="Open Sidebar Care"
              type="button"
              id="sidebar-button"
              className="bg-white p-2 rounded-lg shadow-md text-[#1485CB]"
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
