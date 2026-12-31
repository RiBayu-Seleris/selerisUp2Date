import type { ComponentPropsWithRef } from 'react'
import RouterLink from '@/components/RouterLink'
import { WORKSHOP_LIST_PATH } from '@/Data/workshops'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface HeroBreadcrumbProps extends ComponentPropsWithRef<'nav'> {
  workshopName: string
}

const NS = 'workshop.healthpricing360'

export default function HeroBreadcrumb(props: HeroBreadcrumbProps) {
  const { workshopName, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <nav
      aria-label={t(`${NS}.hero.breadcrumb.workshops`)}
      className={classNames(
        'mb-4 sm:mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 px-1 font-mono text-[11px]',
        'sm:text-[12px] font-[500] uppercase tracking-[0.08em] text-[#667085]',
        'dark:text-[#A3A3A3]',
        className,
      )}
      {...attributes}
    >
      <RouterLink
        to="/"
        {...{ discover: 'none' }}
        className="transition-colors hover:text-[#138A3D] dark:hover:text-[#5EE38F]"
      >
        {t(`${NS}.hero.breadcrumb.home`)}
      </RouterLink>
      <span aria-hidden="true" className="text-[#D0D5DD] dark:text-white/20">
        /
      </span>
      <span>{t(`${NS}.hero.breadcrumb.resources`)}</span>
      <span aria-hidden="true" className="text-[#D0D5DD] dark:text-white/20">
        /
      </span>
      <RouterLink
        to={WORKSHOP_LIST_PATH}
        {...{ discover: 'none' }}
        className="transition-colors hover:text-[#138A3D] dark:hover:text-[#5EE38F]"
      >
        {t(`${NS}.hero.breadcrumb.workshops`)}
      </RouterLink>
      <span aria-hidden="true" className="text-[#D0D5DD] dark:text-white/20">
        /
      </span>
      <span aria-current="page" className="font-[700] text-[#138A3D] dark:text-[#5EE38F]">
        {workshopName}
      </span>
    </nav>
  )
}
