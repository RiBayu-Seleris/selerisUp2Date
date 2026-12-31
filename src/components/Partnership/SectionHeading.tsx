import type { ComponentPropsWithRef } from 'react'

import { classNames } from '@/utils/classNames'

export interface SectionHeadingProps extends ComponentPropsWithRef<'div'> {
  headingId: string
  title: string
  eyebrow?: string
  align?: string
  isInverse?: boolean
}

export default function SectionHeading(props: SectionHeadingProps) {
  const { headingId, title, eyebrow = '', align = 'center', isInverse = false, className, ...attributes } = props
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  const eyebrowClass = isInverse ? 'text-[#4ADE80]' : 'text-[#0E7F40] dark:text-[#3DDC84]'
  const titleClass = isInverse
    ? 'text-white'
    : classNames(
        'text-[#0B3146] dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4]',
        'dark:to-[#AAAAAA] dark:bg-clip-text dark:text-transparent',
      )

  return (
    <div className={classNames('flex flex-col', alignClass, className)} {...attributes}>
      {eyebrow ? (
        <p
          data-aos="fade-up"
          className={classNames('text-[14px] font-semibold sm:text-[15px] lg:text-[16px]', eyebrowClass)}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={headingId}
        data-aos="fade-up"
        data-aos-delay="100"
        className={classNames(
          'max-w-[680px] text-balance text-[length:clamp(26px,7vw,30px)] font-semibold leading-[1.2]',
          'tracking-[-0.02em] sm:text-[32px] lg:text-[36px]',
          [titleClass, eyebrow ? 'mt-2.5' : ''],
        )}
      >
        {title}
      </h2>
    </div>
  )
}
