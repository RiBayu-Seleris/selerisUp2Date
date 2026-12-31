import AboutCompany from '@/components/icons/AboutCompany'
import AboutTeam from '@/components/icons/AboutTeam'
import AboutInnovation from '@/components/icons/AboutInnovation'
import AboutFaq from '@/components/icons/AboutFaq'
import AboutContact from '@/components/icons/AboutContact'
import AboutBlooxia from '@/components/icons/AboutBlooxia'
import ResourceCareer from '@/components/icons/ResourceCareer'
import { NEW_NAV_ENABLED } from '@/Data/NavMenu'
import type { IconComponent } from '@/components/icons/iconTypes'

export interface AboutNavItem {
  url: string
  key: string
  name?: string
  icon: IconComponent
  isExternal?: boolean
}

const BLOOXIA_URL = 'https://blooxia.ai'

const companyItem = {
  url: '/about/company',
  key: 'company',
  name: 'Company',
  icon: AboutCompany,
}

const teamItem = {
  url: '/about/teams',
  key: 'team',
  name: 'Our Team',
  icon: AboutTeam,
}

const innovationItem = {
  url: '/about/innovation',
  key: 'innovation',
  name: 'Innovations',
  icon: AboutInnovation,
}

const faqItem = {
  url: '/about/frequently-ask-question',
  key: 'faq',
  name: 'FAQ',
  icon: AboutFaq,
}

const contactItem = {
  url: '/contact',
  key: 'contact',
  name: 'Contact Us',
  icon: AboutContact,
}

const careerItem = {
  url: '/careers',
  key: 'careers',
  icon: ResourceCareer,
}

const blooxiaItem = {
  url: BLOOXIA_URL,
  key: 'blooxia',
  icon: AboutBlooxia,
  isExternal: true,
}

export const aboutList: AboutNavItem[] = NEW_NAV_ENABLED
  ? [companyItem, teamItem, careerItem, blooxiaItem]
  : [companyItem, teamItem, innovationItem, faqItem, contactItem]
