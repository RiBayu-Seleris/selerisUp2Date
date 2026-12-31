import { Fragment } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from '../WorkshopBenefits.module.css'

export interface BenefitSpreadsheetProps extends ComponentPropsWithRef<'article'> {
  item: {
    title: string
    desc: string
  }
}

const NS = 'workshop.healthpricing360'

const SHEET = [
  [1, 0, 1, 1],
  [1, 1, 0, 1],
  [0, 1, 1, 1],
]

export default function BenefitSpreadsheet(props: BenefitSpreadsheetProps) {
  const { item, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <article
      data-aos="fade-up"
      className={classNames(styles.bnCard, 'md:col-span-1 lg:col-span-2 flex flex-col', className)}
      {...attributes}
    >
      <div className="p-5 sm:p-6 pb-0 sm:pb-0">
        <div
          className={classNames(
            'overflow-hidden rounded-xl border border-[#E4E7EC] bg-[#FCFCFD] dark:border-white/10 dark:bg-white/[0.03]',
          )}
        >
          <div className="flex items-center gap-2 border-b border-[#E4E7EC] px-3 py-2 dark:border-white/10">
            <span
              className={classNames(
                'rounded bg-[#1AB24F]/15 px-1.5 py-0.5 font-mono text-[10px] font-[700] italic text-[#138A3D]',
                'dark:text-[#5EE38F]',
              )}
            >
              fx
            </span>
            <span className="truncate font-mono text-[10.5px] sm:text-[11px] text-[#344054] dark:text-[#D1D5DB]">
              {t(`${NS}.benefits.illus.fx`)}
            </span>
          </div>
          <div className="grid grid-cols-4">
            {SHEET.map((row, rowIndex) => (
              <Fragment key={rowIndex}>
                {row.map((cell, columnIndex) => {
                  const highlighted = rowIndex === 1 && columnIndex === 3
                  return (
                    <span
                      key={`${rowIndex}-${columnIndex}`}
                      className={classNames(
                        'flex h-7 items-center border-b border-r border-[#F2F4F7] px-2',
                        'last:border-r-0 dark:border-white/5',
                        highlighted ? 'bg-[#1AB24F]/10 ring-1 ring-inset ring-[#1AB24F]' : '',
                      )}
                    >
                      {cell ? (
                        <span
                          className={classNames(
                            'h-1.5 rounded-full',
                            highlighted ? 'w-3/4 bg-[#1AB24F]' : 'w-2/3 bg-[#E4E7EC] dark:bg-white/10',
                          )}
                        />
                      ) : null}
                    </span>
                  )
                })}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end p-5 sm:p-6">
        <span className={styles.bnBadge}>{t(`${NS}.benefits.packageNote`)}</span>
        <h3 className={classNames(styles.bnTitle, 'mt-3')}>{item.title}</h3>
        <p className={styles.bnDesc}>{item.desc}</p>
      </div>
    </article>
  )
}
