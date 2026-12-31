import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithRef, FocusEvent, KeyboardEvent, PointerEvent } from 'react'
import { useLocation } from 'react-router'
import Navlink from '@/components/Navlink'
import Transition from '@/components/motion/Transition'
import { partnershipMenuList } from '@/Data/NavMenu'
import { isPartnershipItemActive } from '@/Data/PartnershipList'
import type { PartnershipMenuItem } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface PartnershipDropdownProps extends ComponentPropsWithRef<'li'> {}

const MENU_ID = 'partnership-menu'

export default function PartnershipDropdown(props: PartnershipDropdownProps) {
  const { className, ref, onPointerEnter, onPointerLeave, onBlur, onKeyDown, ...rootProps } = props
  const { t } = useI18n()
  const { pathname, search, hash } = useLocation()
  const fullPath = pathname + search + hash
  const previousPath = useRef(fullPath)
  const menuItemRef = useRef<HTMLLIElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const triggerPointerType = useRef('')
  const [isOpen, setIsOpen] = useState(false)

  useImperativeHandle(ref, () => menuItemRef.current!, [])

  const isItemActive = (item: PartnershipMenuItem) => isPartnershipItemActive(item, pathname)
  const isSectionActive = partnershipMenuList.some(isItemActive)

  function handlePointerEnter(event: PointerEvent<HTMLLIElement>) {
    if (event.pointerType === 'mouse') setIsOpen(true)
    onPointerEnter?.(event)
  }

  function handlePointerLeave(event: PointerEvent<HTMLLIElement>) {
    const focusedElement = document.activeElement
    const hasKeyboardFocusInside =
      menuItemRef.current?.contains(focusedElement) && focusedElement?.matches(':focus-visible')
    if (event.pointerType === 'mouse' && !hasKeyboardFocusInside) setIsOpen(false)
    onPointerLeave?.(event)
  }

  function rememberTriggerPointer(event: PointerEvent<HTMLButtonElement>) {
    triggerPointerType.current = event.pointerType
  }

  function handleTriggerClick() {
    const isMouseClick = triggerPointerType.current === 'mouse'
    triggerPointerType.current = ''
    if (isMouseClick) {
      setIsOpen(true)
      return
    }
    setIsOpen((open) => !open)
  }

  function closeWithEscape(event: KeyboardEvent<HTMLLIElement>) {
    if (event.key === 'Escape' && isOpen) {
      setIsOpen(false)
      triggerRef.current?.focus()
    }
    onKeyDown?.(event)
  }

  function closeWhenFocusLeaves(event: FocusEvent<HTMLLIElement>) {
    if (!menuItemRef.current?.contains(event.relatedTarget)) setIsOpen(false)
    onBlur?.(event)
  }

  useEffect(() => {
    if (!isOpen) return
    function closeOnOutsidePointer(event: globalThis.PointerEvent) {
      if (event.target instanceof Node && menuItemRef.current?.contains(event.target)) return
      setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer)
  }, [isOpen])

  useEffect(() => {
    if (previousPath.current === fullPath) return
    previousPath.current = fullPath
    setIsOpen(false)
  }, [fullPath])

  return (
    <li
      ref={menuItemRef}
      className={classNames('relative list-none', className)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={closeWhenFocusLeaves}
      onKeyDown={closeWithEscape}
      {...rootProps}
    >
      <button
        ref={triggerRef}
        type="button"
        className={classNames(
          'relative inline-flex cursor-pointer items-center rounded-md font-[500] text-[12pt] lg:text-[10pt]',
          'xl:text-[12pt] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4',
          'focus-visible:outline-[#1AB24F] dark:focus-visible:outline-[#3DDC84]',
        )}
        aria-expanded={isOpen ? 'true' : 'false'}
        aria-controls={MENU_ID}
        onPointerDown={rememberTriggerPointer}
        onClick={handleTriggerClick}
      >
        <span
          className={classNames(
            'text-animate-hover dark:dark-text-animate-hover',
            isSectionActive ? 'text-[#18AB53] dark:text-[#EEEEEE]' : '',
          )}
        >
          {`${t('nav.partnership')} `}
          <span aria-hidden="true">▾</span>
        </span>
      </button>
      <Transition
        enterActiveClass="transition duration-150 ease-out motion-reduce:transition-none"
        enterFromClass="translate-y-1 opacity-0"
        leaveActiveClass="transition duration-100 ease-in motion-reduce:transition-none"
        leaveToClass="translate-y-1 opacity-0"
        show={isOpen}
      >
        <div id={MENU_ID} className="absolute right-0 top-full z-50 pt-8">
          <div
            className={classNames(
              'w-full h-auto p-[1px] dark:bg-gradient-to-r dark:from-[#565656]/0 dark:to-[#BCBCBC]/50 rounded-2xl',
              'shadow-lg',
            )}
          >
            <div className="flex flex-col w-[330px] bg-white p-2 rounded-2xl shadow-lg gap-1 dark:bg-[#1D2426]">
              {partnershipMenuList.map((item) => {
                const PartnershipIcon = item.icon
                return (
                  <Navlink
                    key={item.key}
                    href={item.url}
                    className={classNames(
                      'group w-full rounded-xl focus-visible:outline focus-visible:outline-2',
                      'focus-visible:outline-[#1AB24F] dark:focus-visible:outline-[#3DDC84]',
                    )}
                  >
                    <span
                      className={classNames(
                        'flex items-center gap-3.5 w-full rounded-xl px-3 py-3 transition-colors duration-200',
                        isItemActive(item)
                          ? 'bg-[#1AB24F]/[0.08] dark:bg-white/[0.06]'
                          : 'group-hover:bg-[#F3F4F6] dark:group-hover:bg-white/[0.05]',
                      )}
                    >
                      <span
                        className={classNames(
                          'w-10 h-10 shrink-0 rounded-[10px] p-2.5 flex items-center justify-center transition-colors',
                          'duration-200',
                          item.isNew
                            ? 'bg-[#1AB24F]/[0.12] text-[#159447] dark:bg-[#1AB24F]/20 dark:text-[#5EE38F]'
                            : classNames(
                                'bg-[#F3F4F6] text-[#6B7280] group-hover:text-[#159447] dark:bg-white/[0.06]',
                                'dark:text-[#C9C9C9]',
                              ),
                        )}
                      >
                        <PartnershipIcon />
                      </span>
                      <span className="flex flex-col min-w-0 flex-1">
                        <span className="text-[15px] font-[600] text-[#1F2937] dark:text-[#FAFAFA] leading-tight">
                          {t(`nav.partnership_items.${item.key}.title`)}
                        </span>
                        <span className="text-[12.5px] font-[400] text-[#6B7280] dark:text-[#A3A3A3] mt-1 leading-snug">
                          {t(`nav.partnership_items.${item.key}.desc`)}
                        </span>
                      </span>
                      {item.isNew ? (
                        <span
                          className={classNames(
                            'shrink-0 self-start mt-0.5 rounded-full bg-[#1AB24F] px-2 py-[3px] text-[10px]',
                            'font-[700] tracking-[0.06em] text-white',
                          )}
                        >
                          {t('nav.newBadge')}
                        </span>
                      ) : null}
                    </span>
                  </Navlink>
                )
              })}
            </div>
          </div>
        </div>
      </Transition>
    </li>
  )
}
