import { type CSSProperties } from 'react'
import { useLocalizedList } from '@/utils/i18nList'
import StepLine from '@/components/About/StepLine'
import Innovation from '@/assets/icons/innovation.svg'
import Vision from '@/assets/icons/vision.svg'
import TeamWork from '@/assets/icons/team-work.svg'
import Integrity from '@/assets/icons/integrity.svg'
import Focus from '@/assets/icons/focus.svg'
import OptimalPerformance from '@/assets/icons/performance.svg'
import { classNames } from '@/utils/classNames'
import { useStepProgress } from './StepDescription/useStepProgress'
import styles from './StepDescription.module.css'
import { useI18n } from '@/i18n'

const StepsContent = [
  { icon: Innovation },
  { icon: OptimalPerformance },
  { icon: TeamWork },
  { icon: Integrity },
  { icon: Focus },
  { icon: Vision },
]

export default function StepDescription() {
  const { t } = useI18n()
  const localizedSteps = useLocalizedList('about.values.items', StepsContent, ['title', 'description'])
  const {
    pembungkusRef,
    panelRef,
    kolomKiriRef,
    pinAktif,
    lebarLg,
    progresGaris,
    indeksAktif,
    gayaGrafik,
    terimaPatokan,
  } = useStepProgress(StepsContent.length)

  return (
    <div
      ref={pembungkusRef}
      className={classNames('w-full dark:bg-[#17181A]', pinAktif ? styles.pembungkusPin : 'h-full')}
      style={{ '--jarak-pin': `${StepsContent.length * 40}vh` } as CSSProperties}
    >
      <div ref={panelRef} className={classNames(pinAktif ? styles.panelPin : 'h-full')}>
        <div className={classNames(styles.isiNilai, 'relative w-full h-auto')}>
          <div
            className={classNames(
              styles.areaJudul,
              'w-full lg:max-w-3xl h-auto flex flex-col gap-y-1.5 sm:gap-y-3 xl:gap-y-3',
            )}
          >
            <div className="flex w-full h-auto justify-center md:justify-start">
              <p className="text-[17px] sm:text-[22px] md:text-[17px] lg:text-[21px] xl:text-[30px] text-[#1AB24F]">
                {t('about.values.eyebrow')}
              </p>
            </div>
            <div className="flex w-full h-auto lg:pr-16 xl:pr-20 justify-center md:justify-start">
              <p className="text-[18px] sm:text-[28px] lg:text-[26px] xl:text-[46px] text-[#195279] leading-[30px] lg:leading-normal xl:leading-[55px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                {t('about.values.title1')} <span className="inline md:block">{t('about.values.visionTagline')}</span>
              </p>
            </div>
            <div className="flex w-full h-auto justify-center md:justify-start">
              <p className="text-center md:text-start text-[12px] sm:text-[16px] lg:text-[14px] xl:text-[17px] text-[#89A6BA] xl:leading-relaxed lg:pr-20 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
                {t('about.values.title2')} <br className="hidden md:block xl:hidden" /> {t('about.values.title3')}{' '}
                <br className="hidden xl:block" /> {t('about.values.humanFocused')}
              </p>
            </div>
          </div>
          <div
            ref={kolomKiriRef}
            className={classNames(styles.areaButir, 'w-full h-auto flex flex-col justify-center')}
          >
            {pinAktif && lebarLg ? (
              <ul className="flex flex-col w-full">
                {localizedSteps.map((step, index) => (
                  <li key={index} className="flex flex-row gap-x-4 lg:py-4 xl:py-5">
                    <span
                      className={classNames(
                        'shrink-0 flex justify-center items-center w-[42px] h-[42px] xl:w-[52px] xl:h-[52px] rounded-full bg-white dark:bg-[#323232] shadow-md p-1.5 xl:p-2.5 transition-all duration-500',
                        index === indeksAktif ? 'opacity-100' : 'opacity-40 grayscale',
                      )}
                    >
                      <img src={step.icon} alt="" className="w-full h-full object-contain" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <p
                        className={classNames(
                          'text-[16px] xl:text-[20px] transition-colors duration-500',
                          index === indeksAktif ? 'text-[#1AB24F] font-[500]' : 'text-[#9CA3AF] dark:text-[#6F6F6F]',
                        )}
                      >
                        {step.title}
                      </p>
                      <div
                        className="grid transition-[grid-template-rows] duration-500 ease-out"
                        style={{ gridTemplateRows: index === indeksAktif ? '1fr' : '0fr' }}
                      >
                        <p className="overflow-hidden text-[12px] lg:text-[14px] xl:text-[16px] leading-relaxed text-[#195279] dark:text-[#D4D4D4]">
                          <span className="block pt-1">{step.description}</span>
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={classNames(styles.roda, 'w-full')}>
                <div
                  className={classNames(styles.rodaJalur)}
                  style={{ transform: `translateY(calc(var(--tinggi-slot) * -${indeksAktif}))` }}
                >
                  {localizedSteps.map((step, index) => (
                    <div key={index} className={classNames(styles.rodaSlot, 'flex flex-row items-center gap-x-5')}>
                      <div className="shrink-0 flex bg-white dark:bg-[#323232] rounded-full shadow-md p-1.5 sm:p-2 w-[50px] h-[50px] md:w-[56px] md:h-[56px] justify-center items-center">
                        <img src={step.icon} alt="" className="w-full h-full object-contain object-center" />
                      </div>
                      <div className="flex flex-col min-w-0 gap-y-1 md:gap-y-2">
                        <p className="text-[#195279] dark:text-white text-[14px] sm:text-[16px] md:text-[20px] font-[500]">
                          {step.title}
                        </p>
                        <p className="text-[#195279] dark:text-[#D4D4D4] text-[10px] sm:text-[14px] md:text-[15px] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div
            className={classNames(
              styles.areaGrafik,
              'w-full h-auto flex items-center lg:items-start justify-center lg:justify-start',
            )}
            style={gayaGrafik}
          >
            <StepLine progres={progresGaris} onTerukur={terimaPatokan} />
          </div>
        </div>
      </div>
    </div>
  )
}
