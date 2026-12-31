import { useState } from 'react'
import { useLocation } from 'react-router'
import Navlink from '@productComponents/NavLink'
import { creditProductMenu, defaultProductMenu, SELERIS_CREDIT_PATH } from '@/Data/Products/productMenus'
import { useI18n } from '@/i18n'
import { scrollStore } from '@/stores/scroll'
import { classNames } from '@/utils/classNames'

const SCROLLED_MENU_CLASS = 'lg:gap-[20px] xl:gap-[50px] text-[#717171] font-[500] '
const CREDIT_MENU_CLASS = 'lg:gap-[25px] 2lg:gap-[45px] xl:gap-[63px] 2xl:gap-[70px] justify-center text-[#374151]'
const DEFAULT_MENU_CLASS = 'lg:gap-[25px] 2lg:gap-[45px] xl:gap-[63px] 2xl:gap-[70px] justify-center text-[#FAFAFA]'

export default function MenuNav() {
  const { t } = useI18n()
  const location = useLocation()
  const [isScrolled] = useState(() => scrollStore.getState().isScrolled)
  const [isSelerisCredit] = useState(() => location.pathname === SELERIS_CREDIT_PATH)

  return (
    <>
      {isSelerisCredit ? (
        <ul
          className={classNames([
            'flex items-center text-md font-[400]',
            isScrolled ? SCROLLED_MENU_CLASS : CREDIT_MENU_CLASS,
          ])}
        >
          {creditProductMenu.map((creditMenu, index) => (
            <li key={index}>
              <Navlink className="text-[11pt]" href={creditMenu.href}>
                {t(creditMenu.labelKey)}
              </Navlink>
            </li>
          ))}
        </ul>
      ) : null}
      {!isSelerisCredit ? (
        <ul
          className={classNames([
            'flex items-center text-md font-[400]',
            isScrolled ? SCROLLED_MENU_CLASS : DEFAULT_MENU_CLASS,
          ])}
        >
          {defaultProductMenu.map((menuDefault, index) => (
            <li key={index}>
              <Navlink className="text-[11pt]" href={menuDefault.href}>
                {t(menuDefault.labelKey)}
              </Navlink>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}
