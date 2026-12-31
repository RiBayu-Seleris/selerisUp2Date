import { useEffect, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { useLocation } from 'react-router'
import Logo from '@/assets/images/logo.png'
import DarkLogo from '@/assets/images/darklogo.png'
import MenuNav from '@/components/MenuNav'
import RouterLink from '@/components/RouterLink'
import MenuIcon from '@/components/icons/MenuIcon'
import ThemeToggle from '@/components/reusable/ThemeToggle'
import LanguageSwitcher from '@/components/reusable/LanguageSwitcher'
import { useI18n } from '@/i18n'
import { useSidebarStore } from '@/stores/sidebar'
import { classNames } from '@/utils/classNames'

export interface NavbarProps extends ComponentPropsWithRef<'div'> {}

export default function Navbar(props: NavbarProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const { pathname } = useLocation()
  const sidebarStore = useSidebarStore()
  const [isScrolled, setIsScrolled] = useState(false)

  function scrollHomeToTop() {
    if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    let frameId: number | null = null
    function handleScroll() {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50)
        frameId = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div
      className={classNames(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in flex justify-center',
        isScrolled ? 'pt-6 px-8 ' : 'bg-transparent py-5',
        className,
      )}
      {...rootProps}
    >
      <div
        className={classNames(
          'hidden lg:flex items-center w-full max-w-[1440px] h-auto px-8 lg:px-6 xl:px-8 xls:px-8 2xls:px-0',
          'transition-all duration-500 ease-in',
          isScrolled
            ? classNames(
                'bg-white py-2 xls:px-8 2xls:px-8 rounded-[10px] dark:bg-[#17181A]/50 dark:backdrop-blur-sm',
                'dark:border-[0.5px] border-[0.5px] border-[#DEDEDE] dark:border-[#FAFAFA]/30',
              )
            : 'bg-transparent',
        )}
      >
        <div className="shrink-0">
          <RouterLink to="/" onClick={scrollHomeToTop}>
            <div className="flex w-full items-center">
              <img src={Logo} alt="Logo" className="w-[117px] h-[56px] object-contain dark:hidden" />
              <img src={DarkLogo} alt="Dark Logo" className="w-[117px] h-[56px] object-contain hidden dark:block" />
            </div>
          </RouterLink>
        </div>
        <div className="flex items-center flex-1 min-w-0">
          <nav className="hidden lg:flex items-center w-full justify-center">
            <MenuNav />
          </nav>
        </div>
        <div className="shrink-0 flex justify-end items-center gap-2 xl:gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
      <div
        className={classNames(
          'flex lg:hidden flex-row w-full h-auto justify-between transition-all duration-500 ease-in',
          isScrolled
            ? classNames(
                'px-4 md:px-10 bg-white py-2 rounded-[10px] dark:bg-[#17181A] dark:border border-[0.5px]',
                'border-[#DEDEDE] dark:border-[#FAFAFA]/30',
              )
            : 'px-6 sm:px-8 bg-transparent',
        )}
      >
        <RouterLink to="/" className="w-auto lg:w-[40%] h-auto flex" onClick={scrollHomeToTop}>
          <img src={Logo} alt="Logo" className="w-[80px] h-[56px] object-contain dark:hidden" />
          <img src={DarkLogo} alt="Dark Logo" className="w-[80px] h-[56px] object-contain hidden dark:block" />
        </RouterLink>
        <div className="w-[60%] h-auto flex items-center flex-row justify-end">
          <div className="w-auto h-10 flex items-center justify-end gap-2 sm:gap-3">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
          <div
            className={classNames(
              'w-auto h-auto ml-4 sm:ml-8 lg:ml-0 flex items-center justify-end p-[1px] dark:bg-gradient-to-r',
              'dark:from-[#17181A] dark:from-45% dark:to-[#565656] rounded-lg',
            )}
          >
            <button
              type="button"
              id="sidebarOpenButton"
              aria-label={t('common.openMenu')}
              className="bg-white dark:bg-[#323232] p-2 rounded-lg shadow-md text-[#1AB24F] dark:text-[#FAFAFA]"
              onClick={sidebarStore.open}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
