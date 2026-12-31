import type { ComponentPropsWithRef } from 'react'
import PartnerPathCard from '@/components/Partnership/PartnerPathCard'
import PathsBackdrop from '@/components/Partnership/PathsBackdrop'
import SectionHeading from '@/components/Partnership/SectionHeading'
import { PARTNER_PATHS_SECTION_ID, partnerPaths } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

const NAMESPACE = 'partnershipPage.paths'
const STAGGER_MS = 120

export interface PartnershipPathsProps extends ComponentPropsWithRef<'section'> {}

export default function PartnershipPaths(props: PartnershipPathsProps) {
  const { className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const paths = partnerPaths.map((path, index) => {
    const base = `${NAMESPACE}.items.${path.key}`
    return {
      ...path,
      number: String(index + 1).padStart(2, '0'),
      title: t(`${base}.title`),
      tagline: t(`${base}.tagline`),
      description: t(`${base}.description`),
      suitableFor: tm<string[]>(`${base}.suitableFor`).map((audience) => rt(audience)),
      delay: index * STAGGER_MS,
    }
  })

  return (
    <section
      id={PARTNER_PATHS_SECTION_ID}
      className={classNames('scroll-mt-[104px] px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8', className)}
      aria-labelledby="partnership-paths-title"
      {...attributes}
    >
      <div
        className={classNames(
          'relative isolate rounded-[28px] bg-[linear-gradient(160deg,#0D3149_0%,#0A273A_52%,#071D2C_100%)]',
          'px-5 py-12 shadow-sm over-smallest:px-4 sm:rounded-[32px] sm:px-8 sm:py-16 lg:px-8 lg:py-20',
          'xl:px-12 dark:bg-[linear-gradient(160deg,#142C3D_0%,#102332_55%,#0C1B27_100%)] dark:ring-1',
          'dark:ring-white/10',
        )}
      >
        <PathsBackdrop />
        <SectionHeading
          headingId="partnership-paths-title"
          eyebrow={t(`${NAMESPACE}.eyebrow`)}
          title={t(`${NAMESPACE}.title`)}
          isInverse
        />
        <ul className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-x-6">
          {paths.map((path) => (
            <PartnerPathCard key={path.key} path={path} />
          ))}
        </ul>
      </div>
    </section>
  )
}
