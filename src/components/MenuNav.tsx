import { useEffect, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties, MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router'
import { openProductTab } from '@/components/AppShell/gateController'
import Navlink from '@/components/Navlink'
import PartnershipDropdown from '@/components/PartnershipDropdown'
import { productList } from '@/Data/ProductList'
import type { ProductItem } from '@/Data/ProductList'
import { isLightProductUrl } from '@/Data/ProductLandingPages'
import { aboutList } from '@/Data/AboutList'
import {
  NEW_NAV_ENABLED,
  PARTNERSHIP_MENU_ENABLED,
  PLATFORM_LABEL_KEY,
  platformList,
  solutionMenuList,
} from '@/Data/NavMenu'
import { FAQ_PATH, useResourceList } from '@/Data/ResourceList'
import { WORKSHOP_DYNAMIC } from '@/Data/workshops'
import { loadWorkshopList } from '@/consumeAPI/workshopsApi'
import ArrowRight from '@/components/icons/ArrowRight'
import ArrowUpRight from '@/components/icons/ArrowUpRight'
import Transition from '@/components/motion/Transition'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useIsDark } from '@/utils/useIsDark'

export interface MenuNavProps extends ComponentPropsWithRef<'ul'> {}

const NAV_XL_GAP = PARTNERSHIP_MENU_ENABLED
  ? { scrolled: 'xl:gap-[40px]', top: 'xl:gap-[50px]' }
  : { scrolled: 'xl:gap-[45px]', top: 'xl:gap-[55px]' }

export default function MenuNav(props: MenuNavProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const { pathname } = useLocation()
  const resourceList = useResourceList()
  const isDark = useIsDark()
  const [isHoveringAbout, setIsHoveringAbout] = useState(false)
  const [isHoveringProduct, setIsHoveringProduct] = useState(false)
  const [isHoveringTechnology, setIsHoveringTechnology] = useState(false)
  const [isHoveringSolution, setIsHoveringSolution] = useState(false)
  const [isHoveringResource, setIsHoveringResource] = useState(false)
  const [showUnderConstructionModal, setShowUnderConstructionModal] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHovered, setIsHovered] = useState<number | null>(null)
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  const hasNewResource = resourceList.some((resource) => resource.isNew)
  const isResourceRoute =
    pathname.startsWith('/blog') ||
    (!NEW_NAV_ENABLED && pathname.startsWith('/careers')) ||
    (NEW_NAV_ENABLED && pathname === FAQ_PATH) ||
    pathname.startsWith('/workshop')

  useEffect(() => {
    if (WORKSHOP_DYNAMIC) void loadWorkshopList().catch(() => {})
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

  function handleProductClick(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>, product: ProductItem) {
    if (!product.url) {
      setShowUnderConstructionModal(true)
      return
    }
    if (!isLightProductUrl(product.url)) return
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button) return
    event.preventDefault()
    void openProductTab(product.url)
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) setShowUnderConstructionModal(false)
  }

  return (
    <>
      <ul
        className={classNames(
          'flex items-start text-md font-[400] text-[#374151] transition-all duration-500 ease-in',
          isScrolled
            ? 'lg:gap-[20px] xls:gap-[55px] dark:text-[#DEDEDE]'
            : 'lg:gap-[25px] xls:gap-[60px] justify-start dark:text-[#DEDEDE]',
          isScrolled ? NAV_XL_GAP.scrolled : NAV_XL_GAP.top,
          className,
        )}
        {...rootProps}
      >
        <li>
          <Navlink
            className={classNames(
              'text-[12pt] lg:text-[10pt] xl:text-[12pt] font-[500] text-animate-hover',
              'dark:dark-text-animate-hover',
            )}
            href="/"
          >
            {t('nav.home')}
          </Navlink>
        </li>
        <li
          className="relative list-none"
          onMouseEnter={() => setIsHoveringAbout(true)}
          onMouseLeave={() => setIsHoveringAbout(false)}
        >
          <span
            className={classNames(
              'cursor-pointer relative inline-block text-animate-hover dark:dark-text-animate-hover font-[500]',
              'text-[12pt] lg:text-[10pt] xl:text-[12pt]',
            )}
          >
            {`${t('nav.about')} ▾ `}
          </span>
          {isHoveringAbout ? (
            <div
              onMouseEnter={() => setIsHoveringAbout(true)}
              onMouseLeave={() => setIsHoveringAbout(false)}
              className={classNames('absolute left-0 top-full z-50', isScrolled ? 'pt-8' : 'pt-8')}
            >
              <div
                className={classNames(
                  'w-full h-auto p-[1px] dark:bg-gradient-to-r dark:from-[#565656]/0 dark:to-[#BCBCBC]/50 rounded-2xl',
                  'shadow-lg',
                )}
              >
                <div className="flex flex-col w-[300px] bg-white p-2 rounded-2xl shadow-lg gap-1 dark:bg-[#1D2426]">
                  {aboutList.map((about, index) => {
                    const AboutIcon = about.icon
                    return (
                      <Navlink
                        key={index}
                        href={about.url}
                        target={about.isExternal ? '_blank' : undefined}
                        className="group w-full"
                      >
                        <div
                          className={classNames(
                            'flex items-center gap-3.5 w-full rounded-xl px-3 py-2.5 transition-colors duration-200',
                            pathname === about.url
                              ? 'bg-[#1AB24F]/[0.08] dark:bg-white/[0.06]'
                              : 'group-hover:bg-[#F3F4F6] dark:group-hover:bg-white/[0.05]',
                          )}
                        >
                          <span
                            className={classNames(
                              'w-9 h-9 shrink-0 rounded-[10px] p-2 flex items-center justify-center bg-[#F3F4F6]',
                              'text-[#6B7280] group-hover:text-[#159447] dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                              'transition-colors duration-200',
                            )}
                          >
                            <AboutIcon />
                          </span>
                          <span className="text-[15px] font-[600] text-[#1F2937] dark:text-[#FAFAFA]">
                            {t('nav.about_items.' + about.key)}
                          </span>
                          {about.isExternal ? (
                            <span
                              className={classNames(
                                'ml-auto w-4 h-4 shrink-0 text-[#9CA3AF] group-hover:text-[#159447]',
                                'dark:text-[#8E8E8E] transition-colors duration-200',
                              )}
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
              </div>
            </div>
          ) : null}
        </li>
        <li
          className="relative list-none"
          onMouseEnter={() => setIsHoveringProduct(true)}
          onMouseLeave={() => setIsHoveringProduct(false)}
        >
          <span
            className={classNames(
              'cursor-pointer relative inline-block text-animate-hover dark:dark-text-animate-hover font-[500]',
              'text-[12pt] lg:text-[10pt] xl:text-[12pt]',
            )}
          >
            {`${t('nav.products')} ▾ `}
          </span>
          {isHoveringProduct ? (
            <div
              onMouseEnter={() => setIsHoveringProduct(true)}
              onMouseLeave={() => setIsHoveringProduct(false)}
              className={classNames('absolute -left-[120px] top-full z-50 w-max h-auto', isScrolled ? 'pt-8' : 'pt-8')}
            >
              <div
                className={classNames(
                  'w-full h-auto p-[1px] bg-gradient-to-r from-[#565656]/0 to-[#BCBCBC]/30 rounded-2xl shadow-lg',
                )}
              >
                <div className="w-full h-auto flex flex-col bg-white py-6 px-5 rounded-2xl dark:bg-[#1D2426]">
                  <div className="w-full h-auto flex mb-4">
                    <p className="text-[#4B5563] dark:text-white font-[500] lg:text-[18px]">{t('nav.products')}</p>
                  </div>
                  <div className="grid grid-cols-2 w-auto gap-3">
                    {productList.map((product, index) => {
                      const ProductLink = product.url ? Navlink : 'button'
                      const itemClassName = 'flex justify-start items-start group transition-all duration-300 text-left'
                      const handleClick = (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) =>
                        handleProductClick(event, product)
                      const content = (
                        <div
                          className={classNames(
                            'w-[232px] h-auto flex flex-row gap-x-3 items-center p-2 rounded-md transition-colors',
                            'duration-200',
                          )}
                          style={{ backgroundColor: hoveredProduct === index ? product.color + '1F' : '' }}
                          onMouseEnter={() => setHoveredProduct(index)}
                          onMouseLeave={() => setHoveredProduct(null)}
                        >
                          <div
                            className="w-9 h-9 shrink-0 rounded-md flex justify-center items-center p-1.5"
                            style={{ backgroundColor: isDark ? 'rgba(255, 255, 255, 0.92)' : product.color + '1A' }}
                          >
                            <img
                              src={`/assets/images/product-icon/${product.icon}`}
                              alt=""
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span
                            className={classNames(
                              'flex-1 text-[14px] font-[600] text-[#374151] dark:text-transparent dark:bg-clip-text',
                              'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                            )}
                          >
                            {product.name}
                          </span>
                          <span
                            className="block w-7 h-7 shrink-0 transition-colors duration-200"
                            style={{ color: hoveredProduct === index ? product.color : '#C9C9C9' }}
                          >
                            <ArrowRight />
                          </span>
                        </div>
                      )

                      return ProductLink === 'button' ? (
                        <ProductLink key={index} type="button" className={itemClassName} onClick={handleClick}>
                          {content}
                        </ProductLink>
                      ) : (
                        <ProductLink
                          key={index}
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={itemClassName}
                          onClick={handleClick}
                        >
                          {content}
                        </ProductLink>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </li>
        <li
          className="relative list-none"
          onMouseEnter={() => setIsHoveringTechnology(true)}
          onMouseLeave={() => setIsHoveringTechnology(false)}
        >
          <span
            className={classNames(
              'cursor-pointer relative inline-block text-animate-hover dark:dark-text-animate-hover font-[500]',
              'text-[12pt] lg:text-[10pt] xl:text-[12pt]',
            )}
          >
            {`${t(PLATFORM_LABEL_KEY)} ▾ `}
          </span>
          {isHoveringTechnology ? (
            <div
              onMouseEnter={() => setIsHoveringTechnology(true)}
              onMouseLeave={() => setIsHoveringTechnology(false)}
              className={classNames('absolute left-0 top-full z-50', isScrolled ? 'pt-8' : 'pt-8')}
            >
              <div
                className={classNames(
                  'w-full h-auto p-[1px] dark:bg-gradient-to-r dark:from-[#565656]/0 dark:to-[#BCBCBC]/50 rounded-2xl',
                  'shadow-lg',
                )}
              >
                <div className="flex flex-col w-[320px] bg-white p-2 rounded-2xl shadow-lg gap-1 dark:bg-[#1D2426]">
                  {platformList.map((technology, index) => {
                    const TechnologyIcon = technology.icon
                    return (
                      <Navlink key={index} href={technology.url} className="group w-full">
                        <div
                          className={classNames(
                            'flex items-center gap-3.5 w-full rounded-xl px-3 py-2.5 transition-colors duration-200',
                            pathname === technology.url
                              ? 'bg-[#1AB24F]/[0.08] dark:bg-white/[0.06]'
                              : 'group-hover:bg-[#F3F4F6] dark:group-hover:bg-white/[0.05]',
                          )}
                        >
                          <span
                            className={classNames(
                              'w-9 h-9 shrink-0 rounded-[10px] p-2 flex items-center justify-center bg-[#F3F4F6]',
                              'text-[#6B7280] group-hover:text-[#159447] dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                              'transition-colors duration-200',
                            )}
                          >
                            <TechnologyIcon />
                          </span>
                          <span className="text-[15px] font-[600] text-[#1F2937] dark:text-[#FAFAFA]">
                            {technology.key ? t(`nav.platform_items.${technology.key}`) : technology.name}
                          </span>
                        </div>
                      </Navlink>
                    )
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </li>
        <li
          className="relative list-none"
          onMouseEnter={() => setIsHoveringSolution(true)}
          onMouseLeave={() => setIsHoveringSolution(false)}
        >
          <span
            className={classNames(
              'cursor-pointer relative inline-block text-animate-hover dark:dark-text-animate-hover font-[500]',
              'text-[12pt] lg:text-[10pt] xl:text-[12pt]',
            )}
          >
            {`${t('nav.solutions')} ▾ `}
          </span>
          {isHoveringSolution ? (
            <div
              onMouseEnter={() => setIsHoveringSolution(true)}
              onMouseLeave={() => setIsHoveringSolution(false)}
              className={classNames(
                'absolute lg:-left-[400px] xl:-left-[300px] top-full z-50 w-max h-auto',
                isScrolled ? 'pt-8' : 'pt-8',
              )}
            >
              <div
                className={classNames(
                  'w-full h-auto p-[1px] bg-gradient-to-r from-[#565656]/0 to-[#BCBCBC]/30 rounded-2xl shadow-lg',
                )}
              >
                <div className="w-full h-auto flex flex-col bg-white py-6 px-5 rounded-2xl dark:bg-[#1D2426]">
                  <div className="w-full h-auto flex mb-4">
                    <p className="text-[#4B5563] dark:text-white font-[500] lg:text-[18px]">{t('nav.solutions')}</p>
                  </div>
                  <div className="grid grid-cols-2 w-auto gap-3">
                    {solutionMenuList.map((solution, index) => {
                      const SolutionIcon = solution.icons
                      return (
                        <Navlink
                          key={index}
                          href={solution.url}
                          className="flex justify-start items-start group transition-all duration-300"
                        >
                          <div
                            className={classNames(
                              'w-full h-auto flex flex-row gap-x-3 justify-center items-center p-2 rounded-md',
                              'transition-colors duration-200',
                            )}
                            style={{ backgroundColor: isHovered === index ? solution.bgColor + '40' : '' }}
                            onMouseEnter={() => setIsHovered(index)}
                            onMouseLeave={() => setIsHovered(null)}
                          >
                            <div className="w-fit h-auto flex justify-center items-start">
                              <div
                                className="w-9 h-9 rounded-md flex justify-center items-center p-2"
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
                                  'text-[14px] font-[600] text-[#374151] dark:text-transparent dark:bg-clip-text',
                                  'dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                                )}
                              >
                                {t('solutions.' + solution.slug + '.title')}
                              </span>
                              <span
                                className={classNames('text-[12px] font-[500] solution-text-animate', {
                                  'is-hovered': isHovered === index,
                                })}
                                style={{ '--solution-color': solution.iconColor } as CSSProperties}
                              >
                                {t('solutions.' + solution.slug + '.subtitle')}
                              </span>
                            </div>
                            <div className="w-fit h-auto flex justify-center items-start">
                              <div className="w-11 h-auto rounded-md flex justify-center items-center p-2">
                                <span
                                  className="w-full h-full transition-colors duration-200"
                                  style={{ color: isHovered === index ? solution.iconColor : '#C9C9C9' }}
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
                </div>
              </div>
            </div>
          ) : null}
        </li>
        <li
          className="relative list-none"
          onMouseEnter={() => setIsHoveringResource(true)}
          onMouseLeave={() => setIsHoveringResource(false)}
        >
          <span
            className={classNames(
              'cursor-pointer relative inline-flex items-center gap-2 font-[500] text-[12pt] lg:text-[10pt]',
              'xl:text-[12pt]',
            )}
          >
            {hasNewResource ? (
              <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
                <span
                  className={classNames(
                    'absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1AB24F] opacity-75',
                    'motion-reduce:animate-none dark:bg-[#3DDC84]',
                  )}
                />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-[#1AB24F] dark:bg-[#3DDC84]" />
              </span>
            ) : null}
            <span
              className={classNames(
                'text-animate-hover dark:dark-text-animate-hover',
                isResourceRoute ? 'text-[#18AB53] dark:text-[#EEEEEE]' : '',
              )}
            >
              {`${t('nav.resources')} ▾`}
            </span>
          </span>
          {isHoveringResource ? (
            <div
              onMouseEnter={() => setIsHoveringResource(true)}
              onMouseLeave={() => setIsHoveringResource(false)}
              className="absolute left-0 top-full z-50 pt-8"
            >
              <div
                className={classNames(
                  'w-full h-auto p-[1px] dark:bg-gradient-to-r dark:from-[#565656]/0 dark:to-[#BCBCBC]/50 rounded-2xl',
                  'shadow-lg',
                )}
              >
                <div className="flex flex-col w-[330px] bg-white p-2 rounded-2xl shadow-lg gap-1 dark:bg-[#1D2426]">
                  {resourceList.map((resource) => {
                    const ResourceLink = resource.isComingSoon ? 'button' : Navlink
                    const ResourceIcon = resource.icon
                    const itemClassName = 'group w-full'
                    const content = (
                      <span
                        className={classNames(
                          'flex items-center gap-3.5 w-full rounded-xl px-3 py-3 transition-colors duration-200',
                          pathname === resource.url ||
                            (resource.activePrefix && pathname.startsWith(resource.activePrefix))
                            ? 'bg-[#1AB24F]/[0.08] dark:bg-white/[0.06]'
                            : 'group-hover:bg-[#F3F4F6] dark:group-hover:bg-white/[0.05]',
                        )}
                      >
                        <span
                          className={classNames(
                            'w-10 h-10 shrink-0 rounded-[10px] p-2.5 flex items-center justify-center',
                            'transition-colors duration-200',
                            resource.isNew
                              ? 'bg-[#1AB24F]/[0.12] text-[#159447] dark:bg-[#1AB24F]/20 dark:text-[#5EE38F]'
                              : classNames(
                                  'bg-[#F3F4F6] text-[#6B7280] group-hover:text-[#159447] dark:bg-white/[0.06]',
                                  'dark:text-[#C9C9C9]',
                                ),
                          )}
                        >
                          <ResourceIcon />
                        </span>
                        <span className="flex flex-col min-w-0 flex-1">
                          <span className="text-[15px] font-[600] text-[#1F2937] dark:text-[#FAFAFA] leading-tight">
                            {t(`nav.resource_items.${resource.key}.title`)}
                          </span>
                          <span
                            className={classNames(
                              'text-[12.5px] font-[400] text-[#6B7280] dark:text-[#A3A3A3]',
                              'mt-1 leading-snug',
                            )}
                          >
                            {t(`nav.resource_items.${resource.key}.desc`)}
                          </span>
                        </span>
                        {resource.isNew ? (
                          <span
                            className={classNames(
                              'shrink-0 self-start mt-0.5 rounded-full bg-[#1AB24F] px-2 py-[3px] text-[10px]',
                              'font-[700] tracking-[0.06em] text-white',
                            )}
                          >
                            {t('nav.newBadge')}
                          </span>
                        ) : resource.isComingSoon ? (
                          <span
                            className={classNames(
                              'shrink-0 self-start mt-0.5 rounded-full bg-[#F3F4F6] px-2 py-[3px] text-[10px]',
                              'font-[700] tracking-[0.06em] text-[#6B7280] dark:bg-white/[0.08] dark:text-[#C9C9C9]',
                            )}
                          >
                            {t('nav.soonBadge')}
                          </span>
                        ) : null}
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
              </div>
            </div>
          ) : null}
        </li>
        {PARTNERSHIP_MENU_ENABLED ? (
          <PartnershipDropdown />
        ) : (
          <li>
            <Navlink
              className={classNames(
                'text-[12pt] lg:text-[10pt] xl:text-[12pt] text-animate-hover dark:dark-text-animate-hover',
                'font-[500]',
              )}
              href="/services"
            >
              {t('nav.services')}
            </Navlink>
          </li>
        )}
      </ul>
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
