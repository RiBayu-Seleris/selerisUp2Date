import { useCallback, useEffect, useRef, useState } from 'react'
import type { HTMLAttributes, Ref } from 'react'
import { useLocation } from 'react-router'
import { useContentReady } from '@/components/Products/Shield/useContentReady'
import WorkshopAgenda from '@/components/Workshop/HealthPricing360/WorkshopAgenda'
import WorkshopAudience from '@/components/Workshop/HealthPricing360/WorkshopAudience'
import WorkshopBenefits from '@/components/Workshop/HealthPricing360/WorkshopBenefits'
import WorkshopCta from '@/components/Workshop/HealthPricing360/WorkshopCta'
import WorkshopCurriculum from '@/components/Workshop/HealthPricing360/WorkshopCurriculum'
import WorkshopFaq from '@/components/Workshop/HealthPricing360/WorkshopFaq'
import WorkshopHero from '@/components/Workshop/HealthPricing360/WorkshopHero'
import WorkshopInfo from '@/components/Workshop/HealthPricing360/WorkshopInfo'
import WorkshopOverview from '@/components/Workshop/HealthPricing360/WorkshopOverview'
import WorkshopRegisterModal from '@/components/Workshop/HealthPricing360/WorkshopRegisterModal'
import WorkshopShield from '@/components/Workshop/HealthPricing360/WorkshopShield'
import { WorkshopRegistrationContext } from '@/components/Workshop/HealthPricing360/registrationContext'
import { usePageMeta } from '@/composables/usePageMeta'
import { useWorkshopDetail } from '@/composables/useWorkshopDetail'
import { healthPricing360 } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { scrollToSection } from '@/utils/scrollToSection'
import { pickText } from '@/utils/workshopText'

export interface HealthPricing360Props extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>
}

export default function HealthPricing360(props: HealthPricing360Props) {
  const { className, ...attributes } = props
  const { t, locale } = useI18n()
  const { hash } = useLocation()
  const ready = useContentReady()
  const workshop = useWorkshopDetail(healthPricing360)
  const [registrationOpen, setRegistrationOpen] = useState(false)
  const hashTimers = useRef(new Set<number>())
  const openRegistration = useCallback(() => setRegistrationOpen(true), [])

  useEffect(() => {
    const timers = hashTimers.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
  }, [])

  useEffect(() => {
    if (!ready || !hash) return
    const id = hash.slice(1)
    const timers = hashTimers.current
    const timer = window.setTimeout(() => {
      timers.delete(timer)
      if (id === 'daftar') openRegistration()
      else scrollToSection(id)
    }, 300)
    timers.add(timer)
  }, [ready, hash, openRegistration])

  usePageMeta({
    title: pickText(workshop.content?.seoTitle, locale) || t('workshop.healthpricing360.seo.title'),
    description: pickText(workshop.content?.seoDescription, locale) || t('workshop.healthpricing360.seo.description'),
    path: workshop.path,
    image: workshop.content?.ogImageUrl || workshop.seo.ogImage,
  })

  return (
    <WorkshopRegistrationContext value={openRegistration}>
      <div className={classNames('relative w-full pb-8', className)} {...attributes}>
        <WorkshopHero workshop={workshop} />
        <WorkshopOverview workshop={workshop} />
        <WorkshopCurriculum workshop={workshop} />
        <WorkshopAgenda workshop={workshop} />
        <WorkshopShield workshop={workshop} />
        <WorkshopAudience workshop={workshop} />
        <WorkshopBenefits workshop={workshop} />
        <WorkshopInfo workshop={workshop} />
        <WorkshopFaq workshop={workshop} />
        <WorkshopCta workshop={workshop} />
        <WorkshopRegisterModal open={registrationOpen} workshop={workshop} onClose={() => setRegistrationOpen(false)} />
      </div>
    </WorkshopRegistrationContext>
  )
}
