import AboutCompany from '@/components/icons/AboutCompany'
import CompanyTerms from '@/components/icons/CompanyTerms'
import CompanyPrivacy from '@/components/icons/CompanyPrivacy'
import CompanySecurity from '@/components/icons/CompanySecurity'
import type { IconComponent } from '@/components/icons/iconTypes'

export interface CompanyNavItem {
  url: string
  key: string
  name: string
  icon: IconComponent
}

export const companyList: CompanyNavItem[] = [
  {
    url: '/about/company',
    key: 'about',
    name: 'About',
    icon: AboutCompany,
  },
  {
    url: '/term-and-condition',
    key: 'terms',
    name: 'Terms',
    icon: CompanyTerms,
  },
  {
    url: '/privacy',
    key: 'privacy',
    name: 'Privacy',
    icon: CompanyPrivacy,
  },
  {
    url: '/security',
    key: 'security',
    name: 'Security',
    icon: CompanySecurity,
  },
]
