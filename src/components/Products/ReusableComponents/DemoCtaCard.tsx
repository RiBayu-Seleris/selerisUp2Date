import { type CSSProperties } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './DemoCtaCard.module.css'

export interface DemoCtaCardProps {
  title: string
  text?: string
  buttonLabel: string
  href?: string
  accent?: string
}

export default function DemoCtaCard({
  title,
  text = '',
  buttonLabel,
  href = '/book-a-demo',
  accent = '#0E4BC7',
}: DemoCtaCardProps) {
  return (
    <div
      className={classNames(
        styles.demoCard,
        'relative isolate overflow-hidden rounded-[24px] lg:rounded-[32px] px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16 text-white',
      )}
      style={{ '--demo-accent': accent } as CSSProperties}
    >
      <span aria-hidden="true" className={classNames(styles.demoRing, styles.demoRingA)} />
      <span aria-hidden="true" className={classNames(styles.demoRing, styles.demoRingB)} />
      <span aria-hidden="true" className={classNames(styles.demoGlow)} />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-14">
        <div className="max-w-[640px]">
          <h2 className="text-[24px] sm:text-[30px] lg:text-[32px] xl:text-[36px] font-medium leading-[1.2] tracking-[-0.01em]">
            {title}
          </h2>
          {text ? (
            <p className="mt-3 sm:mt-4 text-[15px] sm:text-[16px] lg:text-[17px] xl:text-[18px] leading-relaxed text-white/90">
              {text}
            </p>
          ) : null}
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classNames(
            styles.demoBtn,
            'shrink-0 inline-flex w-full sm:w-auto sm:self-start lg:self-auto items-center justify-center gap-3 h-12 lg:h-14 px-7 lg:px-8 rounded-full bg-white text-[15px] lg:text-[17px] font-medium',
          )}
        >
          {buttonLabel}{' '}
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={classNames(styles.demoBtnArrow, 'w-[18px] h-[18px]')}
            aria-hidden="true"
          >
            <path
              d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  )
}
