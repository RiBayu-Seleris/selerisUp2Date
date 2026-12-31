import Instagram from '@/components/icons/Instagram'
import Linkedin from '@/components/icons/Linkedin'
import Tiktok from '@/components/icons/Tiktok'
import playstore from '@/assets/images/playstore.png'
import qrAssure from '@/assets/images/qr-assure.svg'
import qrShield from '@/assets/images/qr-shield.svg'
import { companyList } from '@/Data/CompanyList'
import FooterProducts from '@/components/FooterProducts'
import { useProductLogoColor } from '@/Data/Products/useProductLogoColor'
import { classNames } from '@/utils/classNames'
import RouterLink from '@/components/RouterLink'
import { useI18n } from '@/i18n'
import { useState } from 'react'
import { useLocation } from 'react-router'

interface FooterQr {
  src: string
  href: string
  label: string
}

function qrForPath(pathname: string): FooterQr | null {
  if (pathname === '/product/assure') {
    return { src: qrAssure, href: 'https://assure.seleris.ai/', label: 'footer.scanQrAssure' }
  }
  if (pathname === '/product/shield') {
    return { src: qrShield, href: 'https://shield.seleris.ai/', label: 'footer.scanQrShield' }
  }
  return null
}

function footerTitleForPath(pathname: string) {
  if (pathname === '/product/credit-cover') return 'Seleris Credit Cover'
  if (pathname === '/product/shield') return 'Shield'
  if (pathname === '/product/assure') return 'Assure'
  if (pathname === '/product/seleris-credit') return 'Seleris Credit'
  return ''
}

function connectColorForPath(pathname: string) {
  if (pathname === '/product/credit-cover') return 'text-[#E84C7F]'
  if (pathname === '/product/shield') return 'text-[#0071E7]'
  if (pathname === '/product/assure') return 'text-[#2AB857]'
  return ''
}

export default function Footer() {
  const { t } = useI18n()
  const location = useLocation()
  const { logo } = useProductLogoColor()
  const [isSelerisCredit] = useState(() => location.pathname === '/product/seleris-credit')
  const qr = qrForPath(location.pathname)
  const footerTitle = footerTitleForPath(location.pathname)
  const connectColor = connectColorForPath(location.pathname)

  return (
    <div className="relative w-full h-auto">
      <div className="flex flex-col w-full h-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-[210px_258px_max-content_200px] xl:grid-cols-[320px_300px_max-content_200px] lg:justify-between lg:items-start w-full h-auto">
          <div className="order-1 flex flex-col w-full">
            <div className="flex flex-col md:flex-row lg:flex-col w-full h-auto gap-x-5">
              <div className="flex w-full h-full md:w-[60%] lg:w-full lg:justify-start lg:items-start lg:content-start justify-center items-center content-center">
                {logo ? (
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-full h-[60px] md:h-[48px] lg:h-[40px] xl:h-[70px] object-contain object-left"
                  />
                ) : null}
              </div>
              <div className="flex flex-col w-full h-auto mt-5 md:mt-0 lg:mt-4 justify-between lg:justify-center items-center space-y-2 md:space-y-0 lg:space-y-2">
                <div className="w-full h-full flex items-end">
                  <p className="text-base md:text-[20px] lg:text-[16px] text-[#195279] font-[400]">{footerTitle}</p>
                </div>
                <div className="w-full h-full flex items-end">
                  <p className="text-base md:text-[18px] lg:text-[16px] text-[#195279] font-[400] lg:leading-snug">
                    {t('footer.poweredBy')}
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full h-auto mt-4">
              <p className="text-[#B8B8B8] text-base xl:text-[18px] text-justify lg:text-left xl:text-left">
                {t('footer.tagline')}
              </p>
            </div>
            <div className="w-full h-auto mt-4">
              <div className="w-full h-auto flex flex-row justify-start gap-x-3">
                <div className="w-auto h-[30px] lg:h-[30px] text-[#195279]">
                  <a
                    href="https://www.instagram.com/selerisindonesia/?igsh=MXJ1Y3c1ZnFtZGdhNA%3D%3D#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram />
                  </a>
                </div>
                <div className="w-auto h-[30px] lg:h-[30px] text-[#195279]">
                  <a
                    href="https://www.linkedin.com/company/seleris-meditekno-internasional-smi/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin />
                  </a>
                </div>
                <div className="w-auto h-[30px] lg:h-[30px] text-[#195279] dark:text-[#FAFAFA]">
                  <a
                    href="https://www.tiktok.com/@selerisindonesia?lang=id-ID"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Seleris TikTok"
                  >
                    <Tiktok />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <FooterProducts title={t('footer.products')} target="_blank" className="order-2 mt-8 lg:mt-0" />
          <div className="order-3 flex flex-col mt-8 lg:mt-0">
            <p className="text-[#195279] text-[24px] lg:text-[20px] xl:text-[22px] font-medium">
              {t('footer.company')}
            </p>
            {companyList.map((company, index) => {
              const CompanyIcon = company.icon
              return (
                <RouterLink key={index} to={company.url} className="w-fit pt-3.5 xl:pt-4">
                  <span className="flex items-center gap-2 xl:gap-2.5 whitespace-nowrap text-[16px] xl:text-[18px] text-[#B8B8B8]">
                    <span className="flex items-center justify-center shrink-0 w-[26px] h-[26px] xl:w-[30px] xl:h-[30px] rounded-[7px] xl:rounded-lg bg-[#F3F4F6] text-[#6B7280] dark:bg-white/[0.06] dark:text-[#C9C9C9]">
                      <span className="w-4 h-4 xl:w-[18px] xl:h-[18px]">
                        <CompanyIcon />
                      </span>
                    </span>{' '}
                    {t('footer.company_items.' + company.key)}
                  </span>
                </RouterLink>
              )
            })}
          </div>
          {!isSelerisCredit ? (
            <div className="order-5 lg:order-4 flex flex-col mt-10 lg:mt-0">
              <p className="text-[#195279] dark:text-[#FAFAFA] text-[24px] lg:text-[20px] xl:text-[22px] font-medium pb-0">
                {t('footer.getTheApp')}
              </p>
              <div
                className={classNames(
                  qr
                    ? 'flex flex-col items-start gap-6 sm:flex-row sm:justify-center sm:gap-8 lg:flex-col lg:items-start lg:gap-4'
                    : 'flex flex-row lg:flex-col gap-10 lg:gap-0',
                )}
              >
                <a
                  href="https://play.google.com/store/search?q=blooxia&c=apps&hl=id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classNames(
                    qr
                      ? 'flex w-full max-w-[220px] shrink-0 items-center justify-center sm:w-auto lg:justify-start'
                      : 'flex w-auto h-full md:justify-start justify-center items-center content-center xl:justify-start xl:content-start',
                  )}
                >
                  <img
                    src={playstore}
                    alt="Playstore"
                    className={classNames(
                      qr
                        ? 'h-[88px] w-full object-contain object-center sm:h-[100px] sm:w-[200px]'
                        : 'w-auto sm:w-[100px] md:w-[200px] xl:w-[200px] sm:h-[100px] object-contain object-center',
                    )}
                  />
                </a>
                {qr ? (
                  <div className="flex w-auto shrink-0 flex-col items-start gap-y-2 lg:items-start">
                    <a
                      href={qr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[12px] bg-white p-2 shadow-sm ring-1 ring-black/5"
                    >
                      <img
                        src={qr.src}
                        alt={t(qr.label)}
                        className="h-[100px] w-[100px] object-contain sm:h-[104px] sm:w-[104px]"
                        loading="lazy"
                        decoding="async"
                      />
                    </a>
                    <span className="text-[11px] text-[#7C8A99] dark:text-[#9AA5B1]">{t(qr.label)}</span>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
          <div className="order-4 lg:order-5 lg:col-span-4 lg:grid lg:grid-cols-subgrid lg:gap-y-4 lg:items-start mt-8 lg:mt-12 pt-6 lg:py-8 border-t border-[#d8dee4]">
            <p className="text-[#195279] text-[24px] lg:text-[20px] xl:text-[22px] font-medium lg:col-span-4">
              {t('footer.stayConnects')}
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 mt-4 lg:contents">
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] font-[500] text-[14px] xl:text-[16px]">
                  {' '}
                  Seleris Asia Pacific Technology Pte.Ltd{' '}
                </p>
                <a
                  href="https://maps.app.goo.gl/8EZcoxw2NPYhc7ed8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classNames([`${connectColor} text-[14px] xl:text-[16px]`])}
                >
                  {' '}
                  16 Raffles Quay #35 - 01B Hong Leong Building SINGAPORE (048581){' '}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] font-[500] text-[14px] xl:text-[16px]">
                  {' '}
                  PT Seleris Meditekno Internasional{' '}
                </p>
                <a
                  href="https://maps.app.goo.gl/ywhqmCdfhGod9Mps6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classNames([`${connectColor} text-[14px] xl:text-[16px]`])}
                >
                  {' '}
                  Graha SMI, Jl. Raya Ragunan No. 29 A, Jakarta Selatan, Indonesia 12540{' '}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] font-[500] text-[14px] xl:text-[16px]">{t('footer.phone')}</p>
                <a
                  href="tel:+622178835193"
                  className={classNames([`${connectColor} text-[14px] xl:text-[16px] whitespace-nowrap`])}
                >
                  {' '}
                  +62 (21) 7883 5193{' '}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] font-[500] text-[14px] xl:text-[16px]">{t('footer.email')}</p>
                <a href="mailto:info@seleris.ai" className={classNames([`${connectColor} text-[14px] xl:text-[16px]`])}>
                  {' '}
                  info@seleris.ai{' '}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[1px] bg-[#d8dee4] rounded-full mt-5 lg:mt-0" />
        <div className="flex flex-col w-full justify-center text-center items-center pb-6 pt-4 gap-y-2">
          <p className="text-[16px] lg:text-[18px] xl:text-[20px] dark:text-[#FAFAFA]/40 font-[400]">
            {' '}
            PT Seleris Meditekno Internasional{' '}
          </p>
          <p className="text-[12px] lg:text-[14px] xl:text-[16px] dark:text-[#FAFAFA]/40 font-[400]">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </div>
  )
}
