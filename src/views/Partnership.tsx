import { useEffect, useLayoutEffect } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { useLocation } from 'react-router'
import HeroSection from '@/components/Partnership/HeroSection'
import PartnershipBenefits from '@/components/Partnership/PartnershipBenefits'
import PartnershipClosingCta from '@/components/Partnership/PartnershipClosingCta'
import PartnershipLicensing from '@/components/Partnership/PartnershipLicensing'
import PartnershipOtherOptions from '@/components/Partnership/PartnershipOtherOptions'
import PartnershipPaths from '@/components/Partnership/PartnershipPaths'
import PartnershipSteps from '@/components/Partnership/PartnershipSteps'
import { usePageMeta } from '@/composables/usePageMeta'
import { PARTNERSHIP_PAGE_PATH } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { scrollToSection } from '@/utils/scrollToSection'
import styles from './Partnership.module.css'

export interface PartnershipProps extends ComponentPropsWithRef<'div'> {}

export default function Partnership(props: PartnershipProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()
  const { hash } = useLocation()
  const pageTitle = `Seleris | ${t('partnershipPage.seo.title')}`

  usePageMeta({
    title: pageTitle,
    description: t('partnershipPage.seo.description'),
    path: PARTNERSHIP_PAGE_PATH,
  })

  useEffect(() => {
    const previousTitle = document.title
    document.title = pageTitle
    return () => {
      if (document.title === pageTitle) document.title = previousTitle
    }
  }, [pageTitle])

  useLayoutEffect(() => {
    const scrollToRouteHash = () => {
      if (!hash) return
      scrollToSection(decodeURIComponent(hash.slice(1)), { smooth: false })
    }
    document.addEventListener('seleris:content-ready', scrollToRouteHash)
    return () => document.removeEventListener('seleris:content-ready', scrollToRouteHash)
  }, [hash])

  return (
    <div className={classNames(styles.partnershipPage, 'relative z-10', className)} {...attributes}>
      <HeroSection />
      <PartnershipBenefits />
      <PartnershipPaths />
      <PartnershipLicensing />
      <PartnershipSteps />
      <PartnershipOtherOptions />
      <PartnershipClosingCta />
    </div>
  )
}
