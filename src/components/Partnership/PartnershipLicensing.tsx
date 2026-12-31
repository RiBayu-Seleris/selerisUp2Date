import type { ComponentPropsWithRef } from 'react'
import ArrowRightLine from '@/components/icons/ArrowRightLine'
import LicensingBackdrop from '@/components/Partnership/LicensingBackdrop'
import LicensingDiagram from '@/components/Partnership/LicensingDiagram'
import SectionHeading from '@/components/Partnership/SectionHeading'
import SubLicensingGlobe from '@/components/Partnership/SubLicensingGlobe'
import RouterLink from '@/components/RouterLink'
import { LICENSING_SECTION_ID, SUB_LICENSING_FEATURE_INDEX } from '@/Data/PartnershipList'
import { SOLUTION_SHOWCASES } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

const SOURCE_SLUG = 'b2b-partnership'
const SOURCE = `solutions.${SOURCE_SLUG}`
const SOURCE_SHOWCASE = SOLUTION_SHOWCASES[SOURCE_SLUG]
const LICENSING_FEATURES = SOURCE_SHOWCASE?.keyFeatures ?? []
const GLOBE_MODE = SOURCE_SHOWCASE?.globe.mode ?? 'regions'
const SUB_LICENSING_KEY = `${SOURCE}.moreFeatures.${SUB_LICENSING_FEATURE_INDEX}`
const TEXT_KEYS = {
  eyebrow: 'nav.partnership_items.licensing.title',
  title: `${SOURCE}.showcase.overview.title`,
  description: `${SOURCE}.showcase.overview.description`,
  core: `${SOURCE}.showcase.featureVisuals.2.core`,
  subLicensingTitle: `${SUB_LICENSING_KEY}.title`,
  subLicensingDescription: `${SUB_LICENSING_KEY}.description`,
  cta: `${SOURCE}.cta.buttonText`,
}
const DEMO_PATH = '/book-a-demo'

const PANEL_CLASS = classNames(
  'relative isolate rounded-[28px] border border-[#DCEBE3] px-5 py-12 shadow-sm over-smallest:px-4',
  'sm:rounded-[32px] sm:px-8 sm:py-16 lg:px-8 lg:py-20 xl:px-12 dark:border-white/10',
)
const CTA_CLASS = classNames(
  'group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#0A6B45]',
  'px-7 text-[15px] font-semibold text-white shadow-sm over-smallest:gap-2 over-smallest:px-4',
  'over-smallest:text-[13.5px] transition-[background-color,transform] duration-300',
  'hover:-translate-y-0.5 hover:bg-[#08583A] focus-visible:outline focus-visible:outline-2',
  'focus-visible:outline-offset-2 focus-visible:outline-[#1AB24F] active:translate-y-0 active:scale-[0.98]',
  'motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:h-[52px] dark:bg-[#0F7A4C]',
  'dark:shadow-[0_0_0_1px_rgba(61,220,132,0.35)] dark:hover:bg-[#0C6A41] dark:focus-visible:outline-[#3DDC84]',
)

export interface PartnershipLicensingProps extends ComponentPropsWithRef<'section'> {}

export default function PartnershipLicensing(props: PartnershipLicensingProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()
  const models = LICENSING_FEATURES.map((feature, index) => ({
    key: index,
    feature,
    textKey: `${SOURCE}.showcase.featureVisuals.${index}`,
    title: t(`${SOURCE}.keyFeatures.${index}.title`),
    description: t(`${SOURCE}.keyFeatures.${index}.description`),
  }))

  return (
    <section
      id={LICENSING_SECTION_ID}
      className={classNames('scroll-mt-[104px] px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8', className)}
      aria-labelledby="partnership-licensing-title"
      {...attributes}
    >
      <div className={PANEL_CLASS}>
        <LicensingBackdrop />
        <SectionHeading
          headingId="partnership-licensing-title"
          eyebrow={t(TEXT_KEYS.eyebrow)}
          title={t(TEXT_KEYS.title)}
        />
        <p
          data-aos="fade-up"
          data-aos-delay="150"
          className={classNames(
            'mx-auto mt-4 max-w-[640px] text-balance text-center text-[15px] leading-[1.7] text-[#56636F]',
            'sm:text-[16px] dark:text-[#B5B5B5]',
          )}
        >
          {t(TEXT_KEYS.description)}
        </p>
        <LicensingDiagram models={models} coreLabel={t(TEXT_KEYS.core)} className="mt-8 lg:mt-12" />
        <SubLicensingGlobe
          data-aos="fade-up"
          className="mt-4 lg:mt-5"
          title={t(TEXT_KEYS.subLicensingTitle)}
          description={t(TEXT_KEYS.subLicensingDescription)}
          globeMode={GLOBE_MODE}
        />
        <div data-aos="fade-up" className="mt-10 flex justify-center">
          <RouterLink to={DEMO_PATH} className={CTA_CLASS}>
            {t(TEXT_KEYS.cta)}
            <span
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            >
              <ArrowRightLine />
            </span>
          </RouterLink>
        </div>
      </div>
    </section>
  )
}
