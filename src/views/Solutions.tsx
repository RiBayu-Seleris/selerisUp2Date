import type { HTMLAttributes } from 'react'
import { useParams } from 'react-router'
import { SolutionLists } from '@/Data/SolutionLists'
import Circle from '@/assets/icons/Solutions/circle'
import ChecklistIcon from '@/components/icons/Checklist'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import KeyFeaturesSection from './Solutions/KeyFeaturesSection'
import styles from './Solutions.module.css'

export interface SolutionsProps extends HTMLAttributes<HTMLDivElement> {}

export default function Solutions(props: SolutionsProps) {
  const { className, ...attributes } = props
  const { slug } = useParams()
  const { t } = useI18n()
  const data = SolutionLists.find((solution) => solution.slug === slug)

  if (!data) {
    return (
      <div className={classNames('flex justify-center items-center h-screen', className)} {...attributes}>
        <p className="text-[#9CA3AF]">{t('solutionPage.notFound')}</p>
      </div>
    )
  }

  return (
    <div
      className={classNames('dark:bg-[#17181A] w-full h-auto flex flex-col gap-y-10', styles.solutions, className)}
      {...attributes}
    >
      <section className="flex w-full h-auto pt-[120px] md:pt-[100px] xl:pt-[160px] dark:bg-[#17181A]">
        <div className="flex flex-col w-full h-auto gap-y-2 lg:gap-y-4 justify-center items-center">
          <div className="w-full h-auto">
            <p
              className={classNames(
                'text-[24px] md:text-[34px] lg:text-[30px] xl:text-[30px]',
                'font-[500] text-[#1AB24F] text-center',
              )}
            >
              {t('solutionPage.label')}
            </p>
          </div>
          <div className="w-full h-auto">
            <p
              className={classNames(
                'text-[20px] sm:text-[24px] md:text-[28px] lg:text-[42px] xl:text-[46px]',
                'font-[500] text-[#195279] text-center leading-relaxed',
                'dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br',
                'dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
              )}
            >
              {t(`solutions.${data.slug}.title`)}
            </p>
          </div>
          <div className="w-full h-auto">
            <p
              className={classNames(
                'text-[14px] md:text-[18px] lg:text-[24px] xl:text-[16px] font-[400] text-[#195279]',
                'px-8 md:px-0 xl:px-48 text-center leading-normal dark:text-transparent',
                'dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
              )}
            >
              {` "${t(`solutions.${data.slug}.hero.subtitle`)}" `}
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-auto flex flex-col gap-y-10">
        <section data-aos="fade-up" className="flex flex-col lg:flex-row gap-y-5 gap-x-6 px-8 xl:px-28">
          <div
            className={classNames(
              'w-full h-auto p-[1px] rounded-2xl bg-[#E3E3E3]',
              'dark:bg-gradient-to-r dark:from-[#17181A] dark:to-[#000000]/60',
            )}
          >
            <div className="w-full h-full bg-white dark:bg-[#1D1F23] rounded-2xl px-6 pt-5 pb-10 lg:pb-0">
              <p className="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px] mb-2 sm:mb-4">
                {t('solutionPage.overview')}
              </p>
              <p
                className={classNames(
                  'text-[#374151] dark:text-[#E8ECF3] text-[12px]',
                  'sm:text-[16px] md:text-[14px] lg:text-[16px] leading-loose',
                )}
              >
                {t(`solutions.${data.slug}.overview.description`)}
              </p>
            </div>
          </div>
          <div
            className={classNames(
              'relative w-full lg:w-[30%] shrink-0 h-auto bg-[#2A6993]',
              'dark:bg-gradient-to-br dark:from-[#2C7AAF] dark:from-[40%] dark:via-[#164A6B] dark:via-[130%]',
              'dark:to-[#0D202D] dark:to-[20%] rounded-2xl px-8 py-8 lg:py-10 justify-center flex flex-col',
              'gap-y-4 sm:gap-y-8 overflow-hidden',
              'shadow-[-9px_11px_200px_0_rgba(42,105,147,0.2)] dark:shadow-[-9px_11px_200px_0_rgba(42,105,147,0.2)]',
            )}
          >
            <div className="absolute z-10 w-full h-full -right-[45%] top-[40%] text-[#4882A9]">
              <Circle className="w-full h-full" />
            </div>
            {data.overview.stats.map((stat, index) => (
              <div key={index} className="relative z-20 w-full h-auto flex flex-col gap-y-2">
                <p className="text-white text-[20px] sm:text-[30px] font-[500] leading-tight tracking-wide">
                  {stat.value}
                </p>
                <p className="text-[#87C6F2] text-[14px]">
                  {t(`solutions.${data.slug}.overview.stats.${index}.label`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <KeyFeaturesSection slug={data.slug} count={data.keyFeatures.count} />

        <section data-aos="fade-up" className="flex flex-col w-full h-auto gap-y-3 px-8 xl:px-28">
          <p className="text-[#1AB24F] font-[500] text-[18px]">{t('solutionPage.moreFeatures')}</p>
          <div
            className={classNames(
              'grid gap-4',
              data.moreFeaturesCount > 3
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : data.moreFeaturesCount === 3
                  ? 'grid-cols-3'
                  : data.moreFeaturesCount === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1',
            )}
          >
            {Array.from({ length: data.moreFeaturesCount }, (_, index) => index + 1).map((position) => (
              <div
                key={position}
                className={classNames(
                  'w-full h-auto p-[1px] bg-[#E3E3E3]',
                  'dark:bg-gradient-to-r dark:from-[#17181A] dark:to-[#000000]/60 rounded-2xl',
                )}
              >
                <div
                  className={classNames(
                    'w-full h-full flex flex-col gap-y-3 xl:gap-y-2',
                    'bg-[#FAFAFA] dark:bg-[#1D1F23] rounded-2xl p-4 md:p-6 shadow',
                  )}
                >
                  <p className="text-[#2A6993] dark:text-white font-[500] text-[16px] xl:text-[18px]">
                    {t(`solutions.${data.slug}.moreFeatures.${position - 1}.title`)}
                  </p>
                  <p className="text-[#5C6778] text-[12px] md:text-[14px] lg:text-[16px] font-[400]">
                    {t(`solutions.${data.slug}.moreFeatures.${position - 1}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section data-aos="fade-up" className="w-full h-auto px-8 xl:px-28">
          <div
            className={classNames(
              'w-full h-auto p-[1px] bg-[#E3E3E3]',
              'dark:bg-gradient-to-r dark:from-[#17181A] dark:to-[#000000]/60 rounded-2xl',
            )}
          >
            <div
              className={classNames(
                'flex flex-col w-auto gap-y-8 sm:gap-y-6 xl:gap-y-10 bg-[#FAFAFA] dark:bg-[#1D1F23]',
                'justify-center items-center px-6 sm:px-14 lg:px-8 pt-6 pb-6 xl:pb-14 rounded-2xl',
              )}
            >
              <div className="w-full h-auto flex flex-col gap-y-1">
                <p className="text-[#1AB24F] font-[500] text-[20px] xl:text-[24px] text-center">
                  {t('solutionPage.businessBenefitsTitle')}
                </p>
                <p className="text-[#9CA3AF] text-[12px] xl:text-[16px] text-center">
                  {t('solutionPage.businessBenefitsSubtitle')}
                </p>
              </div>
              <div
                className={classNames(
                  'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
                  'gap-x-6 gap-y-4 sm:gap-y-8 md:gap-x-5 md:gap-y-6',
                )}
              >
                {Array.from({ length: data.businessBenefitsCount }, (_, index) => index + 1).map((position) => (
                  <div
                    key={position}
                    className={classNames(
                      'flex flex-row md:flex-col items-center gap-y-1 sm:gap-y-4',
                      'md:text-center gap-x-3 md:gap-x-0',
                    )}
                  >
                    <div
                      className={classNames(
                        'w-6 h-6 shrink-0 md:shrink sm:w-10 sm:h-10 rounded-full bg-[#ADF9C5] dark:bg-[#2AB857]',
                        'flex items-center justify-center p-1 sm:p-2',
                      )}
                    >
                      <div
                        className={classNames(
                          'w-full h-full bg-gradient-to-b from-[#2AB857] to-[#7DD89A] rounded-full',
                          'flex items-center justify-center text-white shadow-[0_12px_11.8px_0_rgba(0,0,0,0.1)]',
                        )}
                      >
                        <ChecklistIcon />
                      </div>
                    </div>
                    <p className="text-[#195279] dark:text-[#D4D4D4] text-[12px] sm:text-[14px] md:px-2">
                      {t(`solutions.${data.slug}.businessBenefits.${position - 1}.label`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section data-aos="fade-up" className="w-full h-auto flex flex-col justify-center items-center px-8 xl:px-28">
          <div
            className={classNames(
              'w-full h-auto bg-[#1AB24F] rounded-2xl px-5 py-10 sm:px-0 sm:py-10',
              'flex flex-col items-center gap-6 md:gap-4',
            )}
          >
            <div className="w-full h-auto flex flex-col gap-y-2">
              <p className="text-white font-[600] text-[16px] sm:text-[18px] md:text-[20px] text-center">
                {t(`solutions.${data.slug}.cta.title`)}
              </p>
              <p className="text-white text-[12px] md:text-[14px] text-center">
                {t(`solutions.${data.slug}.cta.subtitle`)}
              </p>
            </div>
            <a
              href="/book-a-demo"
              className={classNames(
                'bg-white text-[#1AB24F] text-[14px] md:text-[16px] font-[500] px-8 sm:px-6',
                'py-2 rounded-full hover:opacity-90 transition',
              )}
            >
              {t(`solutions.${data.slug}.cta.buttonText`)}
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
