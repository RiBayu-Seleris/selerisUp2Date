import { useEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { partnerLogos, partnerLogosDark } from '@/Data/Partners-Clients/PartnerList'
import { clientLogos, clientLogosDark } from '@/Data/Partners-Clients/ClientList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useIsDark } from '@/utils/useIsDark'

export interface PartnersClientsMobileProps extends ComponentPropsWithRef<'div'> {}

const intervalTime = 4000

function renderLogos(logos: string[], visible: boolean) {
  return (
    <div
      className={classNames(
        'col-start-1 row-start-1 flex flex-wrap justify-center gap-3 sm:gap-6 content-start',
        'transition-opacity duration-500',
        visible ? 'opacity-100 delay-500' : 'opacity-0 pointer-events-none',
      )}
      aria-hidden={!visible}
    >
      {logos.map((logo, index) => (
        <div
          key={index}
          className={classNames(
            'group w-[30%] sm:w-[30%] md:w-[22.4%] lg:w-[18%] h-[65px] sm:h-[80px] p-[1px] rounded-xl bg-[#D9D9D9]',
            'dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]',
            'hover:dark:bg-none hover:dark:bg-[#D9D9D9] transition-all duration-300 ease-out',
          )}
        >
          <div
            className={classNames(
              'flex w-full h-full rounded-xl justify-center items-center bg-[#F9FAFB] hover:bg-white',
              'dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25',
            )}
          >
            <img
              src={logo}
              alt="partner logo"
              className="w-auto h-full object-contain filter transition duration-300"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function PartnersClientsMobile(props: PartnersClientsMobileProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()
  const isDark = useIsDark()
  const [showPartners, setShowPartners] = useState(true)
  const progress = useRef(0)
  const logoPartner = isDark ? partnerLogosDark : partnerLogos
  const logoClient = isDark ? clientLogosDark : clientLogos

  useEffect(() => {
    const step = 100 / (intervalTime / 100)
    const progressInterval = setInterval(() => {
      progress.current += step
      if (progress.current >= 100) {
        progress.current = 0
        setShowPartners((visible) => !visible)
      }
    }, 100)
    return () => clearInterval(progressInterval)
  }, [])

  function showList(partners: boolean) {
    setShowPartners(partners)
    progress.current = 0
  }

  return (
    <div
      className={classNames('flex flex-col w-full px-8 py-10 dark:bg-[#17181A] duration-300', className)}
      {...rootProps}
    >
      <div className="text-center mb-4">
        <div className="inline-flex gap-2 items-end text-[20px] font-[400] text-[#89A6BA] dark:text-[#6A6A6A]">
          <span>Seleris</span>
          <span
            className={classNames('cursor-pointer', showPartners ? 'text-[#2AB857] dark:text-[#FAFAFA]' : '')}
            onClick={() => showList(true)}
          >
            {t('home.partners.partners')}
          </span>
          <span>&amp;</span>
          <span
            className={classNames('cursor-pointer', !showPartners ? 'text-[#2AB857] dark:text-[#FAFAFA]' : '')}
            onClick={() => showList(false)}
          >
            {t('home.partners.clients')}
          </span>
        </div>
      </div>
      <div className="grid mt-4">
        {renderLogos(logoPartner, showPartners)}
        {renderLogos(logoClient, !showPartners)}
      </div>
    </div>
  )
}
