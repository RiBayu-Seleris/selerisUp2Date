import type { ComponentPropsWithRef } from 'react'
import Logo from '@/assets/images/logo.png'
import DarkLogo from '@/assets/images/darklogo.png'
import Instagram from '@/components/icons/Instagram'
import Linkedin from '@/components/icons/Linkedin'
import Tiktok from '@/components/icons/Tiktok'
import playstore from '@/assets/images/playstore.png'
import { companyList } from '@/Data/CompanyList'
import FooterProducts from '@/components/FooterProducts'
import RouterLink from '@/components/RouterLink'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface FooterProps extends ComponentPropsWithRef<'div'> {}

export default function Footer(props: FooterProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()

  return (
    <div className={classNames('relative w-full h-auto', className)} {...rootProps}>
      <div className="flex flex-col w-full h-auto">
        <div
          className={classNames(
            'flex flex-col lg:grid lg:grid-cols-[210px_258px_max-content_200px]',
            'xl:grid-cols-[320px_300px_max-content_200px] lg:justify-between lg:items-start w-full h-auto',
          )}
        >
          <div className="order-1 flex flex-col w-full">
            <div className="flex flex-row lg:flex-col gap-x-4 md:gap-x-6 w-full h-auto">
              <div
                className={classNames(
                  'flex w-full h-full md:w-[60%] lg:w-full lg:justify-start lg:items-start lg:content-start',
                  'justify-center items-center content-center',
                )}
              >
                <img
                  src={Logo}
                  alt="Logo"
                  className="w-full h-[75%] md:h-[64px] lg:h-[60px] object-contain object-left dark:hidden"
                />
                <img
                  src={DarkLogo}
                  alt="Logo"
                  className="w-full h-[75%] md:h-[64px] lg:h-[60px] object-contain object-left hidden dark:block"
                />
              </div>
              <div className="flex w-full h-auto lg:mt-4 justify-center items-center lg:justify-start lg:items-start">
                <p
                  className={classNames(
                    'text-[#195279] dark:text-[#FAFAFA] font-normal md:text-[28px] lg:text-[22px] xl:text-[18px]',
                    'leading-tight lg:leading-snug',
                  )}
                >
                  {' PT Seleris Meditekno Internasional '}
                </p>
              </div>
            </div>
            <div className="w-full h-auto mt-4">
              <p className="text-[#B8B8B8] text-base xl:text-[18px] text-justify lg:text-left xl:text-left">
                {t('footer.tagline')}
              </p>
            </div>
            <div className="w-full h-auto mt-4">
              <div className="w-full h-auto flex flex-row justify-start gap-x-3">
                <div className="w-auto h-[30px] lg:h-[30px] text-[#195279] dark:text-[#FAFAFA]">
                  <a
                    href="https://www.instagram.com/selerisindonesia/?igsh=MXJ1Y3c1ZnFtZGdhNA%3D%3D#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Seleris Instagram"
                  >
                    <Instagram />
                  </a>
                </div>
                <div className="w-auto h-[30px] lg:h-[30px] text-[#195279] dark:text-[#FAFAFA]">
                  <a
                    href="https://www.linkedin.com/company/seleris-meditekno-internasional-smi/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Seleris LinkedIn"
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
          <FooterProducts title={t('footer.products')} className="order-2 mt-8 lg:mt-0" />
          <div className="order-3 flex flex-col mt-8 lg:mt-0">
            <p className="text-[#195279] dark:text-[#FAFAFA] text-[24px] lg:text-[20px] xl:text-[22px] font-medium">
              {t('footer.company')}
            </p>
            {companyList.map((company, index) => {
              const CompanyIcon = company.icon
              return (
                <RouterLink key={index} to={company.url} className="w-fit pt-3.5 xl:pt-4">
                  <span
                    className={classNames(
                      'flex items-center gap-2 xl:gap-2.5 whitespace-nowrap text-[16px] xl:text-[18px]',
                      'text-[#B8B8B8]',
                    )}
                  >
                    <span
                      className={classNames(
                        'flex items-center justify-center shrink-0 w-[26px] h-[26px] xl:w-[30px] xl:h-[30px]',
                        'rounded-[7px] xl:rounded-lg bg-[#F3F4F6] text-[#6B7280] dark:bg-white/[0.06]',
                        'dark:text-[#C9C9C9]',
                      )}
                    >
                      <span className="w-4 h-4 xl:w-[18px] xl:h-[18px]">
                        <CompanyIcon />
                      </span>
                    </span>
                    {` ${t('footer.company_items.' + company.key)}`}
                  </span>
                </RouterLink>
              )
            })}
          </div>
          <div className="order-5 lg:order-4 flex flex-col mt-10 lg:mt-0">
            <p
              className={classNames(
                'text-[#195279] dark:text-[#FAFAFA] text-[24px] lg:text-[20px] xl:text-[22px]',
                'font-medium pb-0',
              )}
            >
              {t('footer.getTheApp')}
            </p>
            <div className="flex flex-row lg:flex-col gap-10 lg:gap-0">
              <a
                href="https://play.google.com/store/search?q=blooxia&c=apps&hl=id"
                target="_blank"
                rel="noopener noreferrer"
                className={classNames(
                  'flex w-auto h-full md:justify-start justify-center items-center content-center xl:justify-start',
                  'xl:content-start',
                )}
              >
                <img
                  src={playstore}
                  alt="Playstore"
                  className="w-auto sm:w-[100px] md:w-[200px] xl:w-[200px] sm:h-[100px] object-contain object-center"
                />
              </a>
            </div>
          </div>
          <div
            className={classNames(
              'order-4 lg:order-5 lg:col-span-4 lg:grid lg:grid-cols-subgrid lg:gap-y-4 lg:items-start mt-8 lg:mt-12',
              'pt-6 lg:py-8 border-t border-[#d8dee4]',
            )}
          >
            <p
              className={classNames(
                'text-[#195279] dark:text-[#FAFAFA] text-[24px] lg:text-[20px] xl:text-[22px] font-medium',
                'lg:col-span-4',
              )}
            >
              {t('footer.stayConnects')}
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 mt-4 lg:contents">
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] dark:text-[#FAFAFA] font-[500] text-[14px] xl:text-[16px]">
                  {' Seleris Asia Pacific Technology Pte.Ltd '}
                </p>
                <a
                  href="https://maps.app.goo.gl/DrebGjYQbBHyY8DF8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2AB857] text-[14px] xl:text-[16px]"
                >
                  {' 18 Robinson Road #15-01 Singapore 048547. '}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] dark:text-[#FAFAFA] font-[500] text-[14px] xl:text-[16px]">
                  {' PT Seleris Meditekno Internasional '}
                </p>
                <a
                  href="https://maps.app.goo.gl/ywhqmCdfhGod9Mps6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2AB857] text-[14px] xl:text-[16px]"
                >
                  {' Graha SMI, Jl. Raya Ragunan No. 29 A, Jakarta Selatan, Indonesia 12540 '}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] dark:text-[#FAFAFA] font-[500] text-[14px] xl:text-[16px]">
                  {t('footer.phone')}
                </p>
                <a href="tel:+622178835193" className="text-[#2AB857] text-[14px] xl:text-[16px] whitespace-nowrap">
                  {' +62 (21) 7883 5193 '}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[#343F52] dark:text-[#FAFAFA] font-[500] text-[14px] xl:text-[16px]">
                  {t('footer.email')}
                </p>
                <a href="mailto:info@seleris.ai" className="text-[#2AB857] text-[14px] xl:text-[16px]">
                  {' info@seleris.ai '}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[1px] bg-[#d8dee4] rounded-full mt-5 lg:mt-0" />
        <div className="flex flex-col w-full justify-center text-center items-center pb-6 pt-4 gap-y-2">
          <p className="text-[16px] lg:text-[18px] xl:text-[20px] dark:text-[#FAFAFA]/40 font-[400]">
            {' PT Seleris Meditekno Internasional '}
          </p>
          <p className="text-[12px] lg:text-[14px] xl:text-[16px] dark:text-[#FAFAFA]/40 font-[400]">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </div>
  )
}
