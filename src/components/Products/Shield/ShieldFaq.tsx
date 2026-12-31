import { useState } from 'react'
import { bersihkanHtml } from '@/utils/sanitizeHtml'
import { useLocalizedList } from '@/utils/i18nList'
import { shieldFaq } from '@/Data/Products/Shield/ShieldFaq'
import { classNames } from '@/utils/classNames'
import styles from './ShieldFaq.module.css'
import { useI18n } from '@/i18n'

export default function ShieldFaq() {
  const { t } = useI18n()
  const faqs = useLocalizedList('products.shield.faq', shieldFaq, ['question', 'answer'])
  const [open, setOpen] = useState(0)

  const toggle = (index: number) => {
    setOpen((current) => (current === index ? -1 : index))
  }

  return (
    <section id="faq" className="relative w-full px-8">
      <div
        className={classNames(
          styles.faqPanel,
          'relative mx-auto max-w-[1376px] rounded-[25px] md:rounded-[36px] bg-[#253F65] px-8 py-[52px] md:py-[77px] lg:px-[72px] lg:py-[72px]',
        )}
      >
        <div className={classNames(styles.faqGlow)} aria-hidden="true" />
        <div className="relative grid grid-cols-1 gap-[32px] lg:grid-cols-[minmax(320px,1fr)_minmax(0,720px)] lg:gap-[48px] xl:grid-cols-[minmax(400px,1fr)_minmax(0,720px)] xl:gap-[64px]">
          <h2
            data-aos="fade-up"
            className="text-white font-normal tracking-[-0.015em] text-[28px] md:text-[36px] xl:text-[45px] leading-[1.25] lg:sticky lg:top-[126px] lg:self-start"
          >
            <span className="block">{t('products.shield.landing.faq.titleLine1')}</span>
            <span className="block">{t('products.shield.landing.faq.titleLine2')}</span>
            <span className="block">{t('products.shield.landing.faq.titleLine3')}</span>
          </h2>
          <ul>
            {faqs.map((faq, i) => (
              <li key={i} className={classNames(styles.faqItem, { [styles.isOpen]: open === i })}>
                <h3 className="m-0">
                  <button
                    id={`faq-q-${i}`}
                    type="button"
                    className={classNames(
                      styles.faqQ,
                      'flex w-full items-center justify-between gap-[20px] py-[13px] md:py-[16px] text-left',
                    )}
                    aria-expanded={open === i}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => {
                      toggle(i)
                    }}
                  >
                    <span className="text-white text-[15px] md:text-[18px] xl:text-[21px] leading-snug tracking-[-0.01em]">
                      {faq.question}
                    </span>
                    <span
                      className={classNames(
                        styles.faqIcon,
                        'flex h-[26px] w-[26px] md:h-[29px] md:w-[29px] shrink-0 items-center justify-center rounded-full bg-white text-[#253F65]',
                      )}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 20 20" fill="none" className="h-[13px] w-[13px]">
                        <path
                          d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={open !== i}
                  className={classNames(styles.faqA)}
                >
                  <div className="overflow-hidden">
                    <div
                      className={classNames(
                        styles.faqABody,
                        'pb-[16px] pr-[39px] text-[#B9C6D8] text-[13px] md:text-[14px] xl:text-[15px] leading-[1.8]',
                      )}
                      dangerouslySetInnerHTML={{ __html: bersihkanHtml(faq.answer) }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
