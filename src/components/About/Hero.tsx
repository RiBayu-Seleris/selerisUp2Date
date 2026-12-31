import AboutHero from '@/assets/images/About-hero-image2.png'
import FrameCaptionAboutHero from '@/assets/images/About-frame-hero2.svg'
import FrameCaptionAboutHeroDark from '@/assets/images/About-frame-hero2-dark.svg'
import { classNames } from '@/utils/classNames'
import styles from './Hero.module.css'
import { useI18n } from '@/i18n'

export default function Hero() {
  const { t } = useI18n()
  return (
    <div className="flex relative w-full h-auto">
      <div className="flex relative flex-col md:flex-row w-full h-auto justify-between gap-x-10 lg:gap-x-10 mt-[120px] md:mt-[150px] lg:mt-[160px] xl:pr-24">
        <div className="flex w-full md:w-full lg:w-[40%] xl:w-[45%] h-auto">
          <div className="flex flex-col w-full h-auto justify-center gap-y-3 sm:gap-y-1 lg:gap-y-5 text-center md:text-left">
            <div className="w-full h-auto">
              <p className="text-2xl lg:text-[30px] xl:text-[30px] text-[#1AB24F] font-[500]">
                {t('about.hero.eyebrow')}
              </p>
            </div>
            <div className="w-full h-auto">
              <p className="text-[24px] md:text-[30px] lg:text-[32px] xl:text-[60px] font-[500] text-[#195279] lg:leading-[54px] xl:leading-tight dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] px-10 sm:px-0">
                {t('about.hero.title')}
              </p>
            </div>
            <div className="w-full h-auto">
              <p className="md:text-[14px] lg:text-[17px] xl:text-[23px] text-[#89A6BA] dark:text-[#6F6F6F] lg:leading-[54px] xl:leading-[45px]">
                {t('about.hero.subtitle')}
              </p>
            </div>
          </div>
        </div>
        <div className="relative flex flex-col gap-y-5 md:gap-y-0 w-full h-auto md:w-full lg:w-[55%] xl:w-auto justify-end lg:justify-end items-end pt-10 md:pt-5 lg:pt-0">
          <div
            className={classNames(
              'hidden md:flex absolute md:w-[80%] lg:w-[60%] xl:w-[75%] md:-top-[10px] lg:-top-[33px] xl:-top-[24px] md:-left-[25%] lg:left-[7%] xl:-left-[25%]',
              styles.leftCustomTarget,
            )}
          >
            <div className="relative w-full h-full">
              <img
                src={FrameCaptionAboutHero}
                alt="About Banner"
                className="block dark:hidden w-full h-full drop-shadow-[0_10px_15px_rgba(0,0,0,0.07)]"
              />
              <img
                src={FrameCaptionAboutHeroDark}
                alt="About Banner"
                className="hidden dark:block w-full h-full drop-shadow-[0_10px_15px_rgba(0,0,0,0.07)]"
              />
              <a
                href="https://maps.app.goo.gl/ywhqmCdfhGod9Mps6"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute w-full h-full top-0 left-0 flex flex-row px-4 gap-x-4"
              >
                <div className="w-auto h-auto flex justify-center items-center">
                  <div className="relative md:w-5 md:h-5 xl:w-6 xl:h-6 flex justify-center items-center">
                    <div className="absolute w-full h-full bg-[#2AB857] rounded-full animate-ping opacity-75" />
                    <div className="md:w-5 md:h-5 xl:w-6 xl:h-6 bg-[#2AB857] rounded-full md:p-[2px] xl:p-[2.5px] flex justify-center items-center">
                      <div className="w-full h-full bg-white dark:bg-[#323232] rounded-full md:p-[3.5px] xl:p-[5px] flex justify-center items-center">
                        <div className="w-full h-full bg-[#2AB857] rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full h-auto flex flex-col justify-center gap-y-1.5">
                  <div className="w-auto h-auto">
                    <p className="text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] font-[500] text-[14px] xl:text-[14px]">
                      {t('about.hero.officeName')}
                    </p>
                  </div>
                  <div className="w-auto h-auto">
                    <p className="text-[#8E98A8] font-[400] text-[10px] xl:text-[12px]">
                      {t('about.hero.officeAddress')}
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <img
            src={AboutHero}
            alt="About Banner"
            className="w-full h-auto md:h-[380px] lg:h-[400px] xl:h-[500px] object-contain md:object-right px-8 md:px-0"
          />
          <div className="absolute flex md:hidden w-full h-auto px-12 bottom-4">
            <a
              href="https://maps.app.goo.gl/ywhqmCdfhGod9Mps6"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full h-full flex flex-row px-4 py-3 gap-x-5 bg-white rounded-2xl drop-shadow-[0_10px_15px_rgba(0,0,0,0.05)]"
            >
              <div className="w-auto h-auto flex justify-center items-center">
                <div className="relative w-5 h-5 flex justify-center items-center">
                  <div className="absolute w-full h-full bg-[#2AB857] rounded-full animate-ping opacity-75" />
                  <div className="w-5 h-5 bg-[#2AB857] rounded-full p-[2px] flex justify-center items-center">
                    <div className="w-full h-full bg-white rounded-full p-[3.5px] flex justify-center items-center">
                      <div className="w-full h-full bg-[#2AB857] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full h-auto flex flex-col justify-center gap-y-1.5">
                <div className="w-auto h-auto">
                  <p className="text-[#195279] font-[400] over-smallest:text-[12px] max-smallest:text-[14px] text-[16px]">
                    {t('about.hero.officeName')}
                  </p>
                </div>
                <div className="w-auto h-auto">
                  <p className="text-[#8E98A8] font-[300] text-[12px]">{t('about.hero.officeAddress')}</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
