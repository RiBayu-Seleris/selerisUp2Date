import { useEffect, useState } from 'react'
import NavLink from '@productComponents/NavLink'
import LanguageSwitcher from '@/components/reusable/LanguageSwitcher'
import MenuIcon from '@/components/icons/MenuIcon'
import ShieldPlayIcon from '@/components/Products/Shield/ShieldPlayIcon'
import { useSidebarStore } from '@/stores/sidebar'
import logo from '@/assets/Products/images/Logo/Shield-Logo-Color.png'
import { SHIELD_PLAY_STORE } from '@/Data/Products/Shield/ShieldLinks'
import { classNames } from '@/utils/classNames'
import RouterLink from '@/components/RouterLink'
import styles from './ShieldNavbar.module.css'
import { useI18n } from '@/i18n'

const SCROLLED_OFFSET_PX = 50

const menu = [
  { href: '#hero', labelKey: 'nav.product_items.home' },
  { href: '#about', labelKey: 'nav.product_items.about' },
  { href: '#testimonial', labelKey: 'nav.product_items.testimonial' },
  { href: '#faq', labelKey: 'nav.product_items.faq' },
  { href: '/contact', labelKey: 'nav.product_items.contact' },
]

function isPageScrolled() {
  return typeof window !== 'undefined' && window.scrollY > SCROLLED_OFFSET_PX
}

function useScrolledState() {
  const [isScrolled, setIsScrolled] = useState(isPageScrolled)

  useEffect(() => {
    let frameId: number | null = null
    const checkScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > SCROLLED_OFFSET_PX)
        frameId = null
      })
    }
    window.addEventListener('scroll', checkScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  return isScrolled
}

function useActiveSection() {
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const ids = menu.filter((item) => item.href.startsWith('#')).map((item) => item.href)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of ids) {
      const element = document.querySelector(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])

  return active
}

export default function ShieldNavbar() {
  const { t } = useI18n()
  const sidebarStore = useSidebarStore()
  const isScrolled = useScrolledState()
  const active = useActiveSection()

  return (
    <div
      className={classNames(
        styles.shieldNav,
        'flex justify-center transition-all duration-500 ease-in',
        isScrolled ? 'pt-6 px-8' : 'py-5',
      )}
    >
      <div
        className={classNames(
          'shield-nav__bar flex w-full max-w-[1440px] items-center transition-all duration-500 ease-in',
          isScrolled
            ? 'bg-white py-2 px-4 md:px-10 lg:px-6 xl:px-8 rounded-[10px] border-[0.5px] border-[#DEDEDE]'
            : 'bg-transparent px-8',
        )}
      >
        <RouterLink to="/product/shield" className="shrink-0 flex h-14 items-center" aria-label="Shield">
          <img src={logo} alt="Shield" className="h-[32px] lg:h-[40px] w-auto object-contain" />
        </RouterLink>
        <nav className="hidden lg:flex flex-1 min-w-0 items-center justify-center">
          <ul className="flex items-center gap-6 xl:gap-9">
            {menu.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className={classNames(
                    styles.shieldNavLink,
                    'text-[14px] xl:text-[15px] transition-colors duration-300',
                    active === item.href
                      ? classNames('text-[#009EE5]', styles.isActive)
                      : 'text-[#434750] hover:text-[#009EE5]',
                  )}
                >
                  {t(item.labelKey)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto shrink-0 flex items-center gap-3 lg:gap-2 xl:gap-3">
          <LanguageSwitcher />
          <a
            href={SHIELD_PLAY_STORE}
            target="_blank"
            rel="noopener noreferrer"
            className={classNames(
              styles.shieldNavCta,
              'hidden lg:inline-flex items-center gap-2 h-10 xl:h-11 px-4 xl:px-5 rounded-full text-white text-[13px] xl:text-[14px] font-medium',
            )}
          >
            <ShieldPlayIcon className="w-[14px] h-[14px]" /> {t('products.shield.landing.downloadApp')}
          </a>
          <button
            aria-label="Open Sidebar Page Product"
            type="button"
            id="sidebar-button"
            className="lg:hidden bg-white p-2 rounded-lg shadow-md text-[#0071E7]"
            onClick={sidebarStore.open}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </div>
  )
}
