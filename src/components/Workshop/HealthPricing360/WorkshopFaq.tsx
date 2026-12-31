import { useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import WorkshopEyebrow from './WorkshopEyebrow'

export interface WorkshopFaqProps extends ComponentPropsWithRef<'section'> {
  workshop: Workshop
}

type FaqMessage = {
  question: string
  answer: string
}

const NS = 'workshop.healthpricing360.faq'

export default function WorkshopFaq(props: WorkshopFaqProps) {
  const { workshop, className, ...attributes } = props
  const { t, tm, rt, locale } = useI18n()
  const [open, setOpen] = useState(0)

  const fromSentris = workshop.faq || []
  const items = fromSentris.length
    ? fromSentris.map((item) => ({
        question: item.question[locale] || item.question.id,
        answer: item.answer[locale] || item.answer.id,
      }))
    : tm<FaqMessage[]>(`${NS}.items`).map((message) => ({
        question: rt(message.question),
        answer: rt(message.answer),
      }))

  const toggle = (index: number) => setOpen((current) => (current === index ? -1 : index))

  return (
    <section
      id="faq"
      className={classNames(
        'relative w-full px-4 sm:px-8 mt-20 lg:mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14',
        className,
      )}
      {...attributes}
    >
      <div data-aos="fade-up" className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <WorkshopEyebrow index="08" label={t(`${NS}.eyebrow`)} />
          <h2
            className={classNames(
              'mt-6 text-[26px] sm:text-[34px] xl:text-[42px] font-[700] leading-[1.15]',
              'tracking-[-0.02em] text-[#0B1324] dark:text-white',
            )}
          >
            {t(`${NS}.title`)}
          </h2>
        </div>
      </div>

      <ul data-aos="fade-up" data-aos-delay="100" className="lg:col-span-8 flex flex-col gap-3">
        {items.map((item, index) => (
          <li
            key={index}
            className={classNames(
              'overflow-hidden rounded-[20px] border transition-colors duration-300',
              open === index
                ? 'border-[#1AB24F]/50 bg-white shadow-[0_18px_40px_-30px_rgba(26,178,79,0.9)] dark:bg-[#1D2426]'
                : 'border-[#E4E7EC] bg-white hover:border-[#D0D5DD] dark:border-white/10 dark:bg-[#1D2426]',
            )}
          >
            <h3>
              <button
                id={`faq-q-${index}`}
                type="button"
                aria-expanded={open === index}
                aria-controls={`faq-a-${index}`}
                className="flex w-full items-center justify-between gap-5 px-5 py-4 sm:px-6 sm:py-5 text-left"
                onClick={() => toggle(index)}
              >
                <span className="flex items-start gap-4">
                  <span
                    className={classNames(
                      'mt-0.5 font-mono text-[12px] font-[600]',
                      open === index ? 'text-[#1AB24F]' : 'text-[#98A2B3]',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={classNames(
                      'text-[15.5px] sm:text-[17px] font-[600] leading-[1.45] text-[#0B1324] dark:text-white',
                    )}
                  >
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={classNames(
                    'shrink-0 inline-flex w-8 h-8 items-center justify-center rounded-xl transition-all duration-300',
                    open === index
                      ? 'rotate-180 bg-[#1AB24F] text-white'
                      : 'bg-[#F2F4F7] text-[#475467] dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                  )}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`faq-a-${index}`}
              role="region"
              aria-labelledby={`faq-q-${index}`}
              className={classNames(
                'grid transition-[grid-template-rows] duration-300 ease-out',
                open === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={classNames(
                    'px-5 pb-5 pl-[52px] sm:px-6 sm:pb-6 sm:pl-[60px] text-[14.5px] sm:text-[15.5px]',
                    'leading-[1.75] text-[#475467] dark:text-[#A3A3A3]',
                  )}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
