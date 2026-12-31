import type { ComponentPropsWithRef } from 'react'
import healthResult from '@/assets/Products/images/Shield/v2/health-result.webp'
import shieldMark from '@/assets/Products/images/Shield/v2/shield-mark.webp'
import { useWorkshopContent } from '@/composables/useWorkshopContent'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import BenefitSchedule from './WorkshopBenefits/BenefitSchedule'
import BenefitSpreadsheet from './WorkshopBenefits/BenefitSpreadsheet'
import WorkshopEyebrow from './WorkshopEyebrow'
import styles from './WorkshopBenefits.module.css'

export interface WorkshopBenefitsProps extends ComponentPropsWithRef<'section'> {
  workshop: Workshop
}

type BenefitMessage = {
  title: string
  desc: string
}

const NS = 'workshop.healthpricing360'

const DATASET_ROWS = [
  [72, 40, 88],
  [56, 64, 52],
  [84, 30, 70],
  [48, 76, 60],
]

export default function WorkshopBenefits(props: WorkshopBenefitsProps) {
  const { workshop, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const content = useWorkshopContent(workshop)
  const own = workshop?.content?.benefits || []
  const items = tm<BenefitMessage[]>(`${NS}.benefits.items`).map((message, index) => ({
    title: content.pick(own[index]?.title) || rt(message.title),
    desc: content.pick(own[index]?.description) || rt(message.desc),
  }))
  const datasetHeaders = tm<string[]>(`${NS}.benefits.illus.dataset`).map((message) => rt(message))

  return (
    <section
      id="benefit"
      className={classNames('relative w-full px-4 sm:px-8 mt-20 lg:mt-32', className)}
      {...attributes}
    >
      <div data-aos="fade-up" className="mx-auto max-w-[760px] text-center flex flex-col items-center">
        <WorkshopEyebrow index="06" label={t(`${NS}.benefits.eyebrow`)} />
        <h2
          className={classNames(
            'mt-6 text-[26px] sm:text-[34px] xl:text-[44px] font-[700] leading-[1.15] tracking-[-0.02em]',
            'text-[#0B1324] dark:text-white',
          )}
        >
          {t(`${NS}.benefits.title`)}
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] leading-[1.7] text-[#475467] dark:text-[#A3A3A3]">
          {content.text('benefitsDescription', `${NS}.benefits.desc`)}
        </p>
      </div>

      <div className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        <BenefitSchedule workshop={workshop} item={items[0]} />

        <article
          data-aos="fade-up"
          data-aos-delay="80"
          className={classNames(
            styles.bnCard,
            styles.bnDark,
            'md:col-span-1 lg:col-span-2 lg:row-span-2 flex flex-col text-white',
          )}
        >
          <div className="relative z-10 p-5 sm:p-6">
            <span
              className={classNames(
                'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1 pl-1 pr-3',
                'text-[11.5px] font-[600]',
              )}
            >
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <img src={shieldMark} alt="" width="14" height="14" className="w-3.5 h-3.5 object-contain" />
              </span>
              {' Shield '}
            </span>
            <h3 className="mt-4 text-[18px] sm:text-[20px] font-[700] leading-snug">{items[4].title}</h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-white/70">{items[4].desc}</p>
          </div>
          <div className="relative mt-auto flex min-h-[220px] flex-1 items-end justify-center overflow-hidden px-6">
            <div
              aria-hidden="true"
              className={classNames(
                'absolute left-1/2 bottom-0 w-[90%] aspect-square -translate-x-1/2 translate-y-1/3 rounded-full',
                'bg-[#0071E7]/40 blur-[70px]',
              )}
            />
            <img
              src={healthResult}
              alt=""
              width="606"
              height="808"
              loading="lazy"
              className={classNames(styles.bnPhone, 'relative w-[78%] max-w-[260px] h-auto translate-y-[12%]')}
            />
          </div>
        </article>

        <BenefitSpreadsheet item={items[3]} />

        <article
          data-aos="fade-up"
          data-aos-delay="80"
          className={classNames(styles.bnCard, 'md:col-span-1 lg:col-span-2 flex flex-col')}
        >
          <div className="p-5 sm:p-6 pb-0 sm:pb-0">
            <div className="overflow-hidden rounded-xl border border-[#E4E7EC] dark:border-white/10">
              <div className="grid grid-cols-4 gap-2 bg-[#F2F4F7] px-3 py-2 dark:bg-white/[0.05]">
                {datasetHeaders.map((header) => (
                  <span
                    key={header}
                    className={classNames(
                      'truncate font-mono text-[9.5px] sm:text-[10px] font-[600] uppercase tracking-[0.08em]',
                      'text-[#667085] dark:text-[#A3A3A3]',
                    )}
                  >
                    {header}
                  </span>
                ))}
              </div>
              {DATASET_ROWS.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className={classNames(
                    'grid grid-cols-4 items-center gap-2 border-t border-[#F2F4F7] px-3 py-[7px] dark:border-white/5',
                  )}
                >
                  <span className="font-mono text-[10px] text-[#98A2B3]">
                    {`#${String(rowIndex + 1).padStart(3, '0')}`}
                  </span>
                  {row.map((width, columnIndex) => (
                    <span
                      key={columnIndex}
                      className={classNames(
                        'h-1.5 rounded-full',
                        columnIndex === 1
                          ? 'bg-[#0071E7]/50'
                          : columnIndex === 2
                            ? 'bg-[#1AB24F]/60'
                            : 'bg-[#D0D5DD] dark:bg-white/15',
                      )}
                      style={{ width: `${width}%` }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-end p-5 sm:p-6">
            <h3 className={styles.bnTitle}>{items[2].title}</h3>
            <p className={styles.bnDesc}>{items[2].desc}</p>
          </div>
        </article>

        <article
          data-aos="fade-up"
          className={classNames(styles.bnCard, 'md:col-span-1 lg:col-span-3 flex flex-col sm:flex-row')}
        >
          <div
            className={classNames(
              'relative flex h-[170px] sm:h-auto sm:w-[46%] shrink-0 items-center justify-center overflow-hidden',
              'bg-[#F9FAFB] dark:bg-white/[0.03]',
            )}
          >
            <span
              aria-hidden="true"
              className={classNames(
                'absolute h-[118px] w-[88px] -rotate-[10deg] translate-x-[-26px] rounded-lg border border-[#E4E7EC]',
                'bg-white shadow-sm dark:border-white/10 dark:bg-[#22292B]',
              )}
            />
            <span
              aria-hidden="true"
              className={classNames(
                'absolute h-[118px] w-[88px] rotate-[8deg] translate-x-[24px] rounded-lg border border-[#E4E7EC]',
                'bg-white shadow-sm dark:border-white/10 dark:bg-[#22292B]',
              )}
            />
            <span
              className={classNames(
                'relative flex h-[128px] w-[96px] flex-col overflow-hidden rounded-lg bg-[#071427] p-2.5 text-white',
                'shadow-[0_18px_30px_-14px_rgba(7,20,39,0.8)]',
              )}
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#1AB24F]" />
              <span className="pl-1.5 font-mono text-[7px] font-[600] uppercase tracking-[0.14em] text-[#3DDC84]">
                {t(`${NS}.benefits.illus.handbook`)}
              </span>
              <span className="mt-auto pl-1.5 text-[10px] font-[700] leading-tight">
                {'HEALTHPRICING '}
                <span className="text-[#3DDC84]">360°</span>
              </span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
            <span className={styles.bnBadge}>{t(`${NS}.benefits.packageNote`)}</span>
            <h3 className={classNames(styles.bnTitle, 'mt-3')}>{items[1].title}</h3>
            <p className={styles.bnDesc}>{items[1].desc}</p>
          </div>
        </article>

        <article
          data-aos="fade-up"
          data-aos-delay="80"
          className={classNames(styles.bnCard, 'md:col-span-1 lg:col-span-3 flex flex-col sm:flex-row')}
        >
          <div
            className={classNames(
              'relative flex h-[170px] sm:h-auto sm:w-[46%] shrink-0 items-center justify-center overflow-hidden',
              'bg-[#F2FBF5] dark:bg-[#1AB24F]/[0.06]',
            )}
          >
            <span
              className={classNames(
                'relative flex h-[112px] w-[150px] flex-col items-center rounded-md border border-[#1AB24F]/30',
                'bg-white p-1.5 shadow-[0_16px_30px_-16px_rgba(19,138,61,0.6)] dark:bg-[#22292B]',
              )}
            >
              <span
                className={classNames(
                  'flex h-full w-full flex-col items-center rounded-[3px] border border-[#1AB24F]/20 px-2 pt-2.5',
                )}
              >
                <span
                  className={classNames(
                    'font-mono text-[6.5px] font-[700] uppercase tracking-[0.18em] text-[#138A3D] dark:text-[#5EE38F]',
                  )}
                >
                  {t(`${NS}.benefits.illus.certificate`)}
                </span>
                <span className="mt-1.5 text-[8.5px] font-[700] text-[#0B1324] dark:text-white">
                  HEALTHPRICING 360°
                </span>
                <span className="mt-2.5 h-[3px] w-16 rounded-full bg-[#E4E7EC] dark:bg-white/15" />
                <span className="mt-1.5 h-[3px] w-10 rounded-full bg-[#E4E7EC] dark:bg-white/15" />
              </span>
              <span
                aria-hidden="true"
                className={classNames(
                  'absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#1AB24F]',
                  'text-white ring-4 ring-[#F2FBF5] dark:ring-[#17181A]',
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
            <h3 className={styles.bnTitle}>{items[5].title}</h3>
            <p className={styles.bnDesc}>{items[5].desc}</p>
          </div>
        </article>
      </div>

      <p
        data-aos="fade-up"
        className="mt-5 text-center text-[12.5px] sm:text-[13px] text-[#667085] dark:text-[#A3A3A3]"
      >
        {t(`${NS}.benefits.packageInfo`)}
      </p>
    </section>
  )
}
