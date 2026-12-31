import { useEffect, useState } from 'react'
import NavLink from '@productComponents/NavLink'
import LanguageSwitcher from '@/components/reusable/LanguageSwitcher'
import MenuIcon from '@/components/icons/MenuIcon'
import { useSidebarStore } from '@/stores/sidebar'
import { ccMenu } from '@/Data/Products/CreditCover/CCMenu'
import logoWhite from '@/assets/Products/images/Logo/CC-Logo.png'
import logoColor from '@/assets/Products/images/Logo/CC-Logo-Color.png'
import { classNames } from '@/utils/classNames'
import RouterLink from '@/components/RouterLink'
import { useI18n } from '@/i18n'

const SCROLLED_OFFSET_PX = 10

export default function CCNavbar() {
  const { t } = useI18n()
  const sidebarStore = useSidebarStore()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > SCROLLED_OFFSET_PX)
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <div
      className={classNames(
        'w-full border-b-[0.5px] transition-[background-color,border-color,padding] duration-300',
        isScrolled ? 'bg-[#FDFDFD] border-[#DEDEDE] shadow-sm' : 'bg-transparent border-transparent pt-3 lg:pt-5',
      )}
    >
      <div className="flex lg:grid lg:grid-cols-[1fr_auto_1fr] w-full max-w-[1440px] mx-auto items-center gap-4 lg:gap-3 xl:gap-4 px-8 lg:px-6 xl:px-12 xls:px-16 h-[72px]">
        <RouterLink
          to="/product/credit-cover"
          className="shrink-0 lg:justify-self-start"
          aria-label="Seleris Credit Cover"
        >
          <img
            src={isScrolled ? logoColor : logoWhite}
            alt="Seleris Credit Cover"
            className="h-[36px] lg:h-[40px] w-auto object-contain"
          />
        </RouterLink>
        <nav className="hidden lg:flex justify-center">
          <ul
            className={classNames(
              'flex items-center gap-3 xl:gap-6 xls:gap-8 rounded-[40px] border-[0.5px] px-4 xl:px-6 xls:px-8 py-3 text-[14px] xl:text-[15px] whitespace-nowrap transition-colors duration-300',
              isScrolled ? 'border-transparent text-[#4B5563]' : 'border-white/60 bg-white/20 text-[#FAFAFA]',
            )}
          >
            {ccMenu.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{t(item.labelKey)}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto shrink-0 flex items-center gap-3 lg:gap-2 xl:gap-3 lg:justify-self-end">
          <LanguageSwitcher />
          <a
            href="/book-a-demo"
            target="_blank"
            rel="noopener noreferrer"
            className={classNames(
              'hidden lg:inline-flex items-center justify-center h-10 xl:h-11 px-3 xl:px-5 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors duration-300',
              isScrolled ? 'bg-[#E84C7F] text-white hover:bg-[#D13A6C]' : 'bg-white text-[#E84C7F] hover:bg-[#FDECF2]',
            )}
          >
            {t('products.shared.bookDemo')}
          </a>
          <button
            aria-label="Open Sidebar Page Product"
            type="button"
            id="sidebar-button"
            className="lg:hidden bg-white p-2 rounded-lg shadow-sm text-[#E84C7F]"
            onClick={sidebarStore.open}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </div>
  )
}
