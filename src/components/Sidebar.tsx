import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties, MouseEvent, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router'
import MenuIconClose from '@/components/icons/CloseIcon'
import Navlink from '@/components/Navlink'
import RouterLink from '@/components/RouterLink'
import Logo from '@/assets/images/logo.png'
import DarkLogo from '@/assets/images/darklogo.png'
import { aboutList } from '@/Data/AboutList'
import { productList } from '@/Data/ProductList'
import {
  NEW_NAV_ENABLED,
  PARTNERSHIP_MENU_ENABLED,
  PLATFORM_LABEL_KEY,
  partnershipMenuList,
  platformList,
  solutionMenuList,
} from '@/Data/NavMenu'
import { FAQ_PATH, useResourceList } from '@/Data/ResourceList'
import type { ResourceItem } from '@/Data/ResourceList'
import { isPartnershipItemActive } from '@/Data/PartnershipList'
import type { PartnershipMenuItem } from '@/Data/PartnershipList'
import { WORKSHOP_DYNAMIC } from '@/Data/workshops'
import { loadWorkshopList } from '@/consumeAPI/workshopsApi'
import ArrowRight from '@/components/icons/ArrowRight'
import ArrowUpRight from '@/components/icons/ArrowUpRight'
import Transition from '@/components/motion/Transition'
import { clearTransitions, resolveTransitionClasses, runEnter } from '@/components/motion/transitionClasses'
import { useI18n } from '@/i18n'
import { useSidebarStore } from '@/stores/sidebar'
import { classNames } from '@/utils/classNames'
import { useIsDark } from '@/utils/useIsDark'
import styles from './Sidebar.module.css'

export interface SidebarProps extends ComponentPropsWithRef<'div'> {}

const PARTNERSHIP_LIST_ID = 'sidebar-partnership-list'
const ACTIVE_ROW = 'bg-[#1AB24F]/[0.08] dark:bg-white/[0.06]'
const ACTIVE_ICON = 'bg-[#1AB24F]/[0.12] text-[#159447] dark:bg-[#1AB24F]/20 dark:text-[#5EE38F]'
const IDLE_ICON = 'bg-[#F3F4F6] text-[#6B7280] dark:bg-white/[0.06] dark:text-[#C9C9C9]'
const ACTIVE_TEXT = 'text-[#159447] dark:text-[#5EE38F]'
const SLIDE_TRANSITION = resolveTransitionClasses({ name: 'slide', classes: styles })

const labelClass = (active: boolean) =>
  active ? 'text-[#18AB53] dark:text-[#3DDC84]' : 'text-[#374151] dark:text-[#FAFAFA]'

function SidebarSlidingPanel({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = panel.current
    if (!element) return
    runEnter(element, SLIDE_TRANSITION.enter)
    return () => clearTransitions(element)
  }, [])

  return (
    <div ref={panel} className="ml-auto w-full h-auto px-4 py-6 z-50">
      {children}
    </div>
  )
}

export default function Sidebar(props: SidebarProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const sidebar = useSidebarStore()
  const { pathname, search, hash } = useLocation()
  const fullPath = pathname + search + hash
  const previousPath = useRef(fullPath)
  const resourceList = useResourceList()
  const isDark = useIsDark()

  const [isHovered, setIsHovered] = useState<number | null>(null)
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [showUnderConstructionModal, setShowUnderConstructionModal] = useState(false)
  const hasNewResource = resourceList.some((resource) => resource.isNew)
  const { isOpen, close } = sidebar
  const [menus, setMenus] = useState({
    isSidebarOpen: isOpen,
    hasNewResource,
    isAboutOpen: false,
    isProductOpen: false,
    isTechnologyOpen: false,
    isSolutionOpen: false,
    isResourceOpen: hasNewResource,
    isPartnershipOpen: false,
  })
  const { isAboutOpen, isProductOpen, isTechnologyOpen, isSolutionOpen, isResourceOpen, isPartnershipOpen } = menus

  const isCurrent = (url: string | undefined) => pathname === url
  const isResourceCurrent = (resource: ResourceItem) =>
    isCurrent(resource.url) || (resource.activePrefix && pathname.startsWith(resource.activePrefix))
  const isPartnershipCurrent = (item: PartnershipMenuItem) => isPartnershipItemActive(item, pathname)

  const aboutActive = aboutList.some((item) => isCurrent(item.url))
  const productActive = productList.some((item) => isCurrent(item.url))
  const technologyActive = platformList.some((item) => isCurrent(item.url))
  const solutionActive = solutionMenuList.some((item) => isCurrent(item.url))
  const resourceActive =
    pathname.startsWith('/blog') ||
    (!NEW_NAV_ENABLED && pathname.startsWith('/careers')) ||
    (NEW_NAV_ENABLED && pathname === FAQ_PATH) ||
    pathname.startsWith('/workshop')
  const partnershipActive = partnershipMenuList.some(isPartnershipCurrent)

  if (menus.isSidebarOpen !== isOpen || menus.hasNewResource !== hasNewResource) {
    const justOpened = isOpen && !menus.isSidebarOpen
    setMenus({
      isSidebarOpen: isOpen,
      hasNewResource,
      isAboutOpen: isAboutOpen || (justOpened && aboutActive),
      isProductOpen: isProductOpen || (justOpened && productActive),
      isTechnologyOpen: isTechnologyOpen || (justOpened && technologyActive),
      isSolutionOpen: isSolutionOpen || (justOpened && solutionActive),
      isResourceOpen: isResourceOpen || (hasNewResource && !menus.hasNewResource) || (justOpened && resourceActive),
      isPartnershipOpen: isPartnershipOpen || (justOpened && partnershipActive),
    })
  }

  useEffect(() => {
    if (previousPath.current === fullPath) return
    previousPath.current = fullPath
    close()
  }, [fullPath, close])

  useEffect(() => {
    if (WORKSHOP_DYNAMIC) void loadWorkshopList().catch(() => {})
  }, [])

  function toggleAbout(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMenus((current) => ({ ...current, isAboutOpen: !current.isAboutOpen }))
  }

  function toggleProduct(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMenus((current) => ({ ...current, isProductOpen: !current.isProductOpen }))
  }

  function toggleTechnology(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMenus((current) => ({ ...current, isTechnologyOpen: !current.isTechnologyOpen }))
  }

  function toggleSolution(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMenus((current) => ({ ...current, isSolutionOpen: !current.isSolutionOpen }))
  }

  function toggleResource(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMenus((current) => ({ ...current, isResourceOpen: !current.isResourceOpen }))
  }

  function togglePartnership(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    setMenus((current) => ({ ...current, isPartnershipOpen: !current.isPartnershipOpen }))
  }

  function handleHomeClick() {
    if (pathname !== '/') return
    close()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) setShowUnderConstructionModal(false)
  }

  return (
    <>
      <Transition name="fade" classes={styles}>
        {sidebar.isOpen ? (
          <div
            key="shown"
            className={classNames(
              'fixed inset-0 z-50 flex flex-col transition-all duration-300 overflow-y-auto bg-black/50',
              className,
            )}
            {...rootProps}
          >
            <SidebarSlidingPanel>
              <div
                className={classNames(
                  'w-full h-full bg-white dark:bg-[#17181A] relative z-50 flex flex-col items-center py-6 px-5',
                  'rounded-xl',
                )}
              >
                <div className="flex flex-row w-full h-auto justify-between items-center">
                  <RouterLink to="/" className="w-[80%] h-auto" onClick={handleHomeClick}>
                    <img
                      src={Logo}
                      alt="Logo"
                      className="w-[117px] h-[56px] sm:w-[80px] sm:h-[56px] object-contain dark:hidden"
                    />
                    <img
                      src={DarkLogo}
                      alt="Dark Logo"
                      className="w-[117px] h-[56px] sm:w-[80px] sm:h-[56px] object-contain hidden dark:block"
                    />
                  </RouterLink>
                  <div className="w-[20%] h-auto flex justify-end">
                    <button
                      type="button"
                      aria-label={t('common.closeMenu')}
                      id="sidebarCloseButton"
                      onClick={sidebar.close}
                      className="ml-auto text-2xl font-bold text-gray-700 hover:text-black dark:text-[#FAFAFA]"
                    >
                      <MenuIconClose />
                    </button>
                  </div>
                </div>
                <nav className="w-full flex flex-col mt-8 gap-y-6 sm:gap-y-8">
                  <div className="w-full h-auto">
                    <Navlink href="/">
                      <p className={classNames('font-[500] text-[16px] sm:text-[18px]', labelClass(isCurrent('/')))}>
                        {t('nav.home')}
                      </p>
                    </Navlink>
                  </div>
                  <div className="w-full h-auto flex flex-col">
                    <button
                      id="buttonAboutListMenu"
                      aria-label={t('nav.about')}
                      onClick={toggleAbout}
                      className="w-full h-auto flex flex-row justify-between pr-1"
                    >
                      <div className="w-full h-auto flex items-center">
                        <p className={classNames('text-[16px] sm:text-[18px] font-[500]', labelClass(aboutActive))}>
                          {t('nav.about')}
                        </p>
                      </div>
                      <div className="text-[#374151] dark:text-[#FAFAFA]">
                        <svg
                          className={classNames('w-4 sm:w-5 h-auto transition-transform duration-200 transform', {
                            'rotate-90': isAboutOpen,
                          })}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                    <Transition name="fade" classes={styles}>
                      {isAboutOpen ? (
                        <div
                          key="shown"
                          className={classNames(
                            'w-full h-auto grid grid-cols-2 mt-0.5 sm:mt-3 md:mt-2.5 gap-x-2 gap-y-1 sm:gap-y-2.5',
                            'md:gap-y-3',
                          )}
                        >
                          {aboutList.map((about, index) => {
                            const AboutIcon = about.icon
                            return (
                              <Navlink
                                key={index}
                                href={about.url}
                                target={about.isExternal ? '_blank' : undefined}
                                className="w-full"
                              >
                                <div
                                  className={classNames(
                                    'flex items-center gap-2 sm:gap-3 w-full py-1 px-1.5 rounded-lg transition-colors',
                                    'duration-200',
                                    isCurrent(about.url) ? ACTIVE_ROW : '',
                                  )}
                                >
                                  <span
                                    className={classNames(
                                      'w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg p-1.5 sm:p-2 flex items-center',
                                      'justify-center',
                                      isCurrent(about.url) ? ACTIVE_ICON : IDLE_ICON,
                                    )}
                                  >
                                    <AboutIcon />
                                  </span>
                                  <span
                                    className={classNames(
                                      'min-w-0 flex-1 text-[12px] sm:text-[16px] font-[500]',
                                      isCurrent(about.url) ? ACTIVE_TEXT : 'text-[#4B5563] dark:text-[#E5E7EB]',
                                    )}
                                  >
                                    {t('nav.about_items.' + about.key)}
                                  </span>
                                  {about.isExternal ? (
                                    <span
                                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#9CA3AF] dark:text-[#8E8E8E]"
                                      aria-hidden="true"
                                    >
                                      <ArrowUpRight />
                                    </span>
                                  ) : null}
                                </div>
                              </Navlink>
                            )
                          })}
                        </div>
                      ) : null}
                    </Transition>
                  </div>
                  <div className="w-full h-auto flex flex-col">
                    <button
                      id="buttonProductListMenu"
                      aria-label={t('nav.products')}
                      onClick={toggleProduct}
                      className="w-full h-auto flex flex-row justify-between pr-1"
                    >
                      <div className="w-full h-auto flex items-center">
                        <p className={classNames('text-[16px] sm:text-[18px] font-[500]', labelClass(productActive))}>
                          {t('nav.products')}
                        </p>
                      </div>
                      <div className="text-[#374151] dark:text-[#FAFAFA]">
                        <svg
                          className={classNames('w-4 sm:w-5 h-auto transition-transform duration-200 transform', {
                            'rotate-90': isProductOpen,
                          })}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                    <Transition name="fade" classes={styles}>
                      {isProductOpen ? (
                        <div
                          key="shown"
                          className={classNames(
                            'w-full h-auto grid grid-cols-2 mt-1.5 sm:mt-3 md:mt-2.5 gap-x-2 gap-y-1.5',
                            'sm:gap-y-2.5',
                          )}
                        >
                          {productList.map((product, index) => {
                            const ProductLink = product.url ? Navlink : 'button'
                            const itemClassName = classNames(
                              'flex justify-start items-start group transition-all duration-300 cursor-pointer w-full',
                              'text-left',
                            )
                            const content = (
                              <div
                                className={classNames(
                                  'w-full h-auto flex flex-row gap-x-2 sm:gap-x-3 items-center p-1.5 sm:p-2',
                                  'rounded-md transition-colors duration-200',
                                )}
                                style={{
                                  backgroundColor:
                                    hoveredProduct === index || isCurrent(product.url) ? product.color + '1F' : '',
                                }}
                                onMouseEnter={() => setHoveredProduct(index)}
                                onMouseLeave={() => setHoveredProduct(null)}
                              >
                                <div
                                  className="w-8 h-8 shrink-0 rounded-md flex justify-center items-center p-1.5"
                                  style={{
                                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.92)' : product.color + '1A',
                                  }}
                                >
                                  <img
                                    src={`/assets/images/product-icon/${product.icon}`}
                                    alt=""
                                    className="w-full h-full object-contain"
                                  />
                                </div>
                                <span
                                  className={classNames(
                                    'flex-1 min-w-0 text-[12px] sm:text-[14px] font-[600] text-[#374151]',
                                    'dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br',
                                    'dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                                  )}
                                >
                                  {product.name}
                                </span>
                                <span
                                  className="hidden sm:block w-7 h-7 shrink-0 transition-colors duration-200"
                                  style={{
                                    color:
                                      hoveredProduct === index || isCurrent(product.url) ? product.color : '#C9C9C9',
                                  }}
                                >
                                  <ArrowRight />
                                </span>
                              </div>
                            )

                            return ProductLink === 'button' ? (
                              <ProductLink
                                key={index}
                                type="button"
                                className={itemClassName}
                                onClick={() => setShowUnderConstructionModal(true)}
                              >
                                {content}
                              </ProductLink>
                            ) : (
                              <ProductLink key={index} href={product.url} className={itemClassName}>
                                {content}
                              </ProductLink>
                            )
                          })}
                        </div>
                      ) : null}
                    </Transition>
                  </div>
                  <div className="w-full h-auto flex flex-col">
                    <button
                      id="buttonTechnologyListMenu"
                      aria-label={t(PLATFORM_LABEL_KEY)}
                      onClick={toggleTechnology}
                      className="w-full h-auto flex flex-row justify-between pr-1"
                    >
                      <div className="w-full h-auto flex items-center">
                        <p
                          className={classNames('text-[16px] sm:text-[18px] font-[500]', labelClass(technologyActive))}
                        >
                          {t(PLATFORM_LABEL_KEY)}
                        </p>
                      </div>
                      <div className="text-[#374151] dark:text-[#FAFAFA]">
                        <svg
                          className={classNames('w-4 sm:w-5 h-auto transition-transform duration-200 transform', {
                            'rotate-90': isTechnologyOpen,
                          })}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                    <Transition name="fade" classes={styles}>
                      {isTechnologyOpen ? (
                        <div
                          key="shown"
                          className="w-full h-auto flex flex-col mt-1.5 sm:mt-3 md:mt-2.5 gap-y-1.5 sm:gap-y-2.5"
                        >
                          {platformList.map((technology, index) => {
                            const TechnologyIcon = technology.icon
                            return (
                              <Navlink key={index} href={technology.url} className="w-full">
                                <div
                                  className={classNames(
                                    'flex items-center gap-3 w-full py-1 px-1.5 rounded-lg transition-colors',
                                    'duration-200',
                                    isCurrent(technology.url) ? ACTIVE_ROW : '',
                                  )}
                                >
                                  <span
                                    className={classNames(
                                      'w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg p-1.5 sm:p-2 flex items-center',
                                      'justify-center',
                                      isCurrent(technology.url) ? ACTIVE_ICON : IDLE_ICON,
                                    )}
                                  >
                                    <TechnologyIcon />
                                  </span>
                                  <span
                                    className={classNames(
                                      'min-w-0 flex-1 text-[13px] sm:text-[16px] font-[500]',
                                      isCurrent(technology.url) ? ACTIVE_TEXT : 'text-[#4B5563] dark:text-[#E5E7EB]',
                                    )}
                                  >
                                    {technology.key ? t(`nav.platform_items.${technology.key}`) : technology.name}
                                  </span>
                                </div>
                              </Navlink>
                            )
                          })}
                        </div>
                      ) : null}
                    </Transition>
                  </div>
                  <div className="w-full h-auto flex flex-col gap-y-2 sm:gap-y-4">
                    <button
                      id="buttonSolutionsListMenu"
                      aria-label={t('nav.solutions')}
                      onClick={toggleSolution}
                      className="w-full h-auto flex flex-row justify-between pr-1"
                    >
                      <div className="w-full h-auto flex items-center">
                        <p className={classNames('text-[16px] sm:text-[18px] font-[500]', labelClass(solutionActive))}>
                          {t('nav.solutions')}
                        </p>
                      </div>
                      <div className="text-[#374151] dark:text-[#FAFAFA]">
                        <svg
                          className={classNames('w-4 sm:w-5 h-auto transition-transform duration-200 transform', {
                            'rotate-90': isSolutionOpen,
                          })}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                    <Transition name="fade" classes={styles}>
                      {isSolutionOpen ? (
                        <div key="shown" className="w-full flex flex-col gap-y-4">
                          {solutionMenuList.map((solution, index) => {
                            const SolutionIcon = solution.icons
                            return (
                              <Navlink
                                key={index}
                                href={solution.url}
                                className={classNames(
                                  'flex justify-start items-start group transition-all duration-300',
                                  'cursor-pointer',
                                )}
                              >
                                <div
                                  className={classNames(
                                    'w-full h-auto flex flex-row gap-x-3 justify-center items-center p-1.5 sm:p-2',
                                    'rounded-md transition-colors duration-200',
                                  )}
                                  style={{
                                    backgroundColor:
                                      isHovered === index || isCurrent(solution.url) ? solution.bgColor + '40' : '',
                                  }}
                                  onMouseEnter={() => setIsHovered(index)}
                                  onMouseLeave={() => setIsHovered(null)}
                                >
                                  <div className="w-fit h-auto flex justify-center items-start">
                                    <div
                                      className="w-8 h-8 rounded-md flex justify-center items-center p-2"
                                      style={{
                                        backgroundColor: isDark ? solution.darkBgColor : solution.bgColor,
                                        color: isDark ? solution.darkIconColor : solution.iconColor,
                                      }}
                                    >
                                      <SolutionIcon className="w-full h-full" />
                                    </div>
                                  </div>
                                  <div className="w-full h-auto flex flex-col justify-center items-start">
                                    <span
                                      className={classNames(
                                        'text-[12px] sm:text-[14px] font-[600] text-[#374151] dark:text-transparent',
                                        'dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA]',
                                        'dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                                      )}
                                    >
                                      {t('solutions.' + solution.slug + '.title')}
                                    </span>
                                    <span
                                      className={classNames(
                                        'text-[10px] sm:text-[12px] font-[500] solution-text-animate',
                                        { 'is-hovered': isHovered === index || isCurrent(solution.url) },
                                      )}
                                      style={{ '--solution-color': solution.iconColor } as CSSProperties}
                                    >
                                      {t('solutions.' + solution.slug + '.subtitle')}
                                    </span>
                                  </div>
                                  <div className="w-fit h-auto flex justify-center items-start">
                                    <div className="w-9 h-auto rounded-md flex justify-center items-center p-2">
                                      <span
                                        className="w-full h-full transition-colors duration-200"
                                        style={{
                                          color:
                                            isHovered === index || isCurrent(solution.url)
                                              ? solution.iconColor
                                              : '#C9C9C9',
                                        }}
                                      >
                                        <ArrowRight />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </Navlink>
                            )
                          })}
                        </div>
                      ) : null}
                    </Transition>
                  </div>
                  <div className="w-full h-auto flex flex-col">
                    <button
                      id="buttonResourceListMenu"
                      aria-label={t('nav.resources')}
                      aria-expanded={isResourceOpen}
                      onClick={toggleResource}
                      className="w-full h-auto flex flex-row justify-between pr-1"
                    >
                      <div className="w-full h-auto flex items-center gap-2">
                        {hasNewResource ? (
                          <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
                            <span
                              className={classNames(
                                'absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1AB24F] opacity-75',
                                'motion-reduce:animate-none dark:bg-[#3DDC84]',
                              )}
                            />
                            <span
                              className={classNames(
                                'relative inline-flex w-2 h-2 rounded-full',
                                'bg-[#1AB24F] dark:bg-[#3DDC84]',
                              )}
                            />
                          </span>
                        ) : null}
                        <p className={classNames('text-[16px] sm:text-[18px] font-[500]', labelClass(resourceActive))}>
                          {t('nav.resources')}
                        </p>
                        {hasNewResource ? (
                          <span
                            className={classNames(
                              'rounded-full bg-[#1AB24F] px-2 py-[2px] text-[9px] sm:text-[10px] font-[700]',
                              'tracking-[0.06em] text-white',
                            )}
                          >
                            {t('nav.newBadge')}
                          </span>
                        ) : null}
                      </div>
                      <div className="text-[#374151] dark:text-[#FAFAFA]">
                        <svg
                          className={classNames('w-4 sm:w-5 h-auto transition-transform duration-200 transform', {
                            'rotate-90': isResourceOpen,
                          })}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                    <Transition name="fade" classes={styles}>
                      {isResourceOpen ? (
                        <div key="shown" className="w-full h-auto flex flex-col mt-2 sm:mt-3 gap-1">
                          {resourceList.map((resource) => {
                            const ResourceLink = resource.isComingSoon ? 'button' : Navlink
                            const ResourceIcon = resource.icon
                            const itemClassName = 'w-full'
                            const content = (
                              <span
                                className={classNames(
                                  'flex items-center gap-3 w-full py-1.5 px-1.5 rounded-lg transition-colors',
                                  'duration-200',
                                  isResourceCurrent(resource) ? ACTIVE_ROW : '',
                                )}
                              >
                                <span
                                  className={classNames(
                                    'w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg p-1.5 sm:p-2 flex items-center',
                                    'justify-center',
                                    resource.isNew
                                      ? 'bg-[#1AB24F]/[0.12] text-[#159447] dark:bg-[#1AB24F]/20 dark:text-[#5EE38F]'
                                      : 'bg-[#F3F4F6] text-[#6B7280] dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                                  )}
                                >
                                  <ResourceIcon />
                                </span>
                                <span className="flex flex-col min-w-0 flex-1">
                                  <span
                                    className={classNames(
                                      'flex items-center gap-2 text-[13px] sm:text-[16px] font-[500]',
                                      isResourceCurrent(resource) ? ACTIVE_TEXT : 'text-[#4B5563] dark:text-[#E5E7EB]',
                                    )}
                                  >
                                    {`${t(`nav.resource_items.${resource.key}.title`)} `}
                                    {resource.isNew ? (
                                      <span
                                        className={classNames(
                                          'rounded-full bg-[#1AB24F] px-1.5 py-[1px] text-[9px] font-[700]',
                                          'tracking-[0.06em] text-white',
                                        )}
                                      >
                                        {t('nav.newBadge')}
                                      </span>
                                    ) : resource.isComingSoon ? (
                                      <span
                                        className={classNames(
                                          'rounded-full bg-[#F3F4F6] px-1.5 py-[1px] text-[9px] font-[700]',
                                          'tracking-[0.06em] text-[#6B7280] dark:bg-white/[0.08] dark:text-[#C9C9C9]',
                                        )}
                                      >
                                        {t('nav.soonBadge')}
                                      </span>
                                    ) : null}
                                  </span>
                                  <span className="text-[11px] sm:text-[13px] text-[#8E98A8] leading-snug">
                                    {t(`nav.resource_items.${resource.key}.desc`)}
                                  </span>
                                </span>
                              </span>
                            )

                            return ResourceLink === 'button' ? (
                              <ResourceLink
                                key={resource.key}
                                type="button"
                                className={classNames('text-left', itemClassName)}
                                onClick={() => setShowUnderConstructionModal(true)}
                              >
                                {content}
                              </ResourceLink>
                            ) : (
                              <ResourceLink key={resource.key} href={resource.url!} className={itemClassName}>
                                {content}
                              </ResourceLink>
                            )
                          })}
                        </div>
                      ) : null}
                    </Transition>
                  </div>
                  {PARTNERSHIP_MENU_ENABLED ? (
                    <div className="w-full h-auto flex flex-col">
                      <button
                        id="buttonPartnershipListMenu"
                        type="button"
                        aria-expanded={isPartnershipOpen ? 'true' : 'false'}
                        aria-controls={PARTNERSHIP_LIST_ID}
                        className={classNames(
                          'w-full h-auto flex flex-row justify-between items-center pr-1 rounded-lg',
                          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
                          'focus-visible:outline-[#1AB24F] dark:focus-visible:outline-[#3DDC84]',
                        )}
                        onClick={togglePartnership}
                      >
                        <span className="w-full h-auto flex items-center gap-2">
                          <span
                            className={classNames(
                              'text-[16px] sm:text-[18px] font-[500]',
                              labelClass(partnershipActive),
                            )}
                          >
                            {t('nav.partnership')}
                          </span>
                          <span
                            className={classNames(
                              'rounded-full bg-[#1AB24F] px-2 py-[2px] text-[9px] sm:text-[10px] font-[700]',
                              'tracking-[0.06em] text-white',
                            )}
                          >
                            {t('nav.newBadge')}
                          </span>
                        </span>
                        <span className="text-[#374151] dark:text-[#FAFAFA]" aria-hidden="true">
                          <svg
                            className={classNames('w-4 sm:w-5 h-auto transition-transform duration-200 transform', {
                              'rotate-90': isPartnershipOpen,
                            })}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </button>
                      <Transition name="fade" classes={styles} show={isPartnershipOpen}>
                        <div id={PARTNERSHIP_LIST_ID} className="w-full h-auto flex flex-col mt-2 sm:mt-3 gap-1">
                          {partnershipMenuList.map((item) => {
                            const PartnershipIcon = item.icon
                            return (
                              <Navlink
                                key={item.key}
                                href={item.url}
                                className={classNames(
                                  'w-full rounded-lg focus-visible:outline focus-visible:outline-2',
                                  'focus-visible:outline-[#1AB24F] dark:focus-visible:outline-[#3DDC84]',
                                )}
                              >
                                <span
                                  className={classNames(
                                    'flex items-center gap-3 w-full py-1.5 px-1.5 rounded-lg transition-colors',
                                    'duration-200',
                                    isPartnershipCurrent(item) ? ACTIVE_ROW : '',
                                  )}
                                >
                                  <span
                                    className={classNames(
                                      'w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg p-1.5 sm:p-2 flex items-center',
                                      'justify-center',
                                      item.isNew ? ACTIVE_ICON : IDLE_ICON,
                                    )}
                                  >
                                    <PartnershipIcon />
                                  </span>
                                  <span className="flex flex-col min-w-0 flex-1">
                                    <span
                                      className={classNames(
                                        'flex items-center gap-2 text-[13px] sm:text-[16px] font-[500]',
                                        isPartnershipCurrent(item) ? ACTIVE_TEXT : 'text-[#4B5563] dark:text-[#E5E7EB]',
                                      )}
                                    >
                                      {`${t(`nav.partnership_items.${item.key}.title`)} `}
                                      {item.isNew ? (
                                        <span
                                          className={classNames(
                                            'rounded-full bg-[#1AB24F] px-1.5 py-[1px] text-[9px] font-[700]',
                                            'tracking-[0.06em] text-white',
                                          )}
                                        >
                                          {t('nav.newBadge')}
                                        </span>
                                      ) : null}
                                    </span>
                                    <span className="text-[11px] sm:text-[13px] text-[#8E98A8] leading-snug">
                                      {t(`nav.partnership_items.${item.key}.desc`)}
                                    </span>
                                  </span>
                                </span>
                              </Navlink>
                            )
                          })}
                        </div>
                      </Transition>
                    </div>
                  ) : (
                    <div className="w-full h-auto">
                      <Navlink href="/services">
                        <p
                          className={classNames(
                            'font-[500] text-[16px] sm:text-[18px]',
                            labelClass(isCurrent('/services')),
                          )}
                        >
                          {t('nav.services')}
                        </p>
                      </Navlink>
                    </div>
                  )}
                </nav>
              </div>
            </SidebarSlidingPanel>
          </div>
        ) : null}
      </Transition>
      {createPortal(
        <Transition
          enterActiveClass="transition-opacity duration-200 ease-out"
          leaveActiveClass="transition-opacity duration-150 ease-in"
          enterFromClass="opacity-0"
          leaveToClass="opacity-0"
        >
          {showUnderConstructionModal ? (
            <div
              key="shown"
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
              onClick={handleBackdropClick}
            >
              <div
                className={classNames(
                  'relative bg-white dark:bg-[#1D2426] rounded-2xl shadow-xl p-8 w-[90%] max-w-md flex flex-col',
                  'items-center gap-4',
                )}
              >
                <div
                  className={classNames(
                    'w-16 h-16 rounded-full bg-[#ADF9C5] dark:bg-[#2AB857]/20 flex items-center justify-center',
                    'text-4xl',
                  )}
                >
                  {' 🚧 '}
                </div>
                <h2 className="text-[20px] font-[700] text-[#374151] dark:text-white">
                  {t('underConstruction.title')}
                </h2>
                <p className="text-[14px] text-[#9CA3AF] text-center dark:text-[#D1D5DB]">
                  {t('underConstruction.description')}
                </p>
                <button
                  onClick={() => setShowUnderConstructionModal(false)}
                  className={classNames(
                    'mt-2 px-6 py-2 bg-[#2AB857] hover:bg-[#22a04a] text-white text-[14px] font-[600] rounded-xl',
                    'transition-colors duration-200',
                  )}
                >
                  {t('underConstruction.close')}
                </button>
              </div>
            </div>
          ) : null}
        </Transition>,
        document.body,
      )}
    </>
  )
}
