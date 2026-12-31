import { useEffect } from 'react'
import type { Ref } from 'react'
import { useLocation } from 'react-router'
import MenuNav from '@productComponents/MenuNav'
import MenuIcon from '@/components/icons/MenuIcon'
import LanguageSwitcher from '@/components/reusable/LanguageSwitcher'
import RouterLink from '@/components/RouterLink'
import { useProductLogoColor } from '@/Data/Products/useProductLogoColor'
import { ASSURE_PATH, CREDIT_COVER_PATH, SELERIS_CREDIT_PATH, SHIELD_PATH } from '@/Data/Products/productMenus'
import { updateScroll } from '@/stores/scroll'
import { useSidebarStore } from '@/stores/sidebar'
import { classNames } from '@/utils/classNames'

export interface NavbarScrollProps {
  ref?: Ref<HTMLDivElement>
}

function logoLinkForPath(pathname: string) {
  if (pathname === CREDIT_COVER_PATH) return CREDIT_COVER_PATH
  if (pathname === SHIELD_PATH) return SHIELD_PATH
  if (pathname === ASSURE_PATH) return ASSURE_PATH
  if (pathname === SELERIS_CREDIT_PATH) return SELERIS_CREDIT_PATH
  return pathname
}

function useThrottledScrollUpdate() {
  useEffect(() => {
    let frameId: number | null = null
    const handleScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        updateScroll()
        frameId = null
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])
}

export default function NavbarScroll({ ref }: NavbarScrollProps) {
  const location = useLocation()
  const sidebarStore = useSidebarStore()
  const { logo } = useProductLogoColor()
  const isSelerisCredit = location.pathname === SELERIS_CREDIT_PATH
  const logoLink = logoLinkForPath(location.pathname)

  useThrottledScrollUpdate()

  return (
    <div ref={ref} className="relative w-full z-40">
      <nav className="fixed top-0 left-0 w-full transition-all duration-300 z-40">
        <div className="w-full h-auto mt-0">
          <div className="max-w-full mx-auto px-0">
            <div className="w-full flex items-center justify-between bg-[#FDFDFD] shadow-md px-4 lg:px-16 xl:px-20 xls:px-32 2xls:px-40 py-2 border-[0.5px] border-[#DEDEDE]">
              <div className="hidden max-w-[1440px] mx-auto lg:grid lg:grid-cols-12 w-full h-auto">
                <RouterLink to={logoLink} className="col-span-1 h-auto">
                  <div className="flex w-full h-auto items-center">
                    {logo ? <img src={logo} alt="Logo" className="w-full h-[56px] object-contain dark:hidden" /> : null}
                  </div>
                </RouterLink>
                <div className="hidden lg:flex items-center col-span-10 h-auto">
                  <div className="flex w-full">
                    <nav className="flex items-center w-full justify-center content-center">
                      <MenuNav />
                    </nav>
                  </div>
                </div>
                <div className="hidden lg:flex items-center justify-end col-span-1 h-auto">
                  <LanguageSwitcher />
                </div>
              </div>
              <div className="flex lg:hidden flex-row w-full h-auto justify-between px-4 md:px-8">
                <RouterLink to="/" className="w-[40%] h-auto flex">
                  {logo ? <img src={logo} alt="Logo" className="w-[80px] h-[56px] object-contain dark:hidden" /> : null}
                </RouterLink>
                <div className="w-[60%] h-auto flex items-center flex-row justify-end gap-3">
                  <LanguageSwitcher />
                  <div className="w-[35%] md:w-[15%] h-auto flex items-center justify-end">
                    <button
                      aria-label="Open Sidebar Scroll Product"
                      type="button"
                      id="sidebar-button"
                      className={classNames(
                        'bg-white p-2 rounded-lg shadow-md',
                        isSelerisCredit ? 'text-[#1485CB]' : 'text-[#1AB24F]',
                      )}
                      onClick={() => sidebarStore.open()}
                    >
                      <MenuIcon />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}
