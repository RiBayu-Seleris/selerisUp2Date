import PartnerGrowth from '@/components/icons/PartnerGrowth'
import PartnerMarketing from '@/components/icons/PartnerMarketing'
import PartnerReferral from '@/components/icons/PartnerReferral'
import PartnerReseller from '@/components/icons/PartnerReseller'
import PartnerSolution from '@/components/icons/PartnerSolution'
import PartnerSupport from '@/components/icons/PartnerSupport'
import PartnershipApi from '@/components/icons/PartnershipApi'
import PartnershipHandshake from '@/components/icons/PartnershipHandshake'
import PartnershipLicense from '@/components/icons/PartnershipLicense'
import type { IconComponent } from '@/components/icons/iconTypes'
import { IS_PREVIEW_HOST } from '@/utils/previewHost'

export interface PartnershipOption {
  key: string
  url: string
  icon: IconComponent
}

export interface PartnershipMenuItem extends PartnershipOption {
  isNew: boolean
}

export type PartnerPathKey = 'referral' | 'reseller' | 'solution'

export interface PartnerPath {
  key: PartnerPathKey
  icon: IconComponent
}

export interface PartnerBenefit {
  key: string
  icon: IconComponent
  isFeatured: boolean
}

export type JoinStep = 'register' | 'onboarding' | 'partnering'

export const PARTNERSHIP_ENABLED = IS_PREVIEW_HOST

export const PARTNER_REGISTER_URL = 'https://selerishub.com/register'

export const PARTNERSHIP_PAGE_PATH = '/kemitraan'

export const PARTNER_PATHS_SECTION_ID = 'jalur-kemitraan'

export const LICENSING_SOLUTION_PATH = '/solution/b2b-partnership'

export const apiServicesItem: PartnershipMenuItem = {
  key: 'services',
  url: '/services',
  icon: PartnershipApi,
  isNew: false,
}

export const partnerProgramItem: PartnershipMenuItem = {
  key: 'partnership',
  url: PARTNERSHIP_PAGE_PATH,
  icon: PartnershipHandshake,
  isNew: true,
}

export const partnershipList: PartnershipMenuItem[] = [apiServicesItem, partnerProgramItem]

export const partnerPaths: PartnerPath[] = [
  { key: 'referral', icon: PartnerReferral },
  { key: 'reseller', icon: PartnerReseller },
  { key: 'solution', icon: PartnerSolution },
]

export const partnerBenefits: PartnerBenefit[] = [
  { key: 'revenue', icon: PartnerGrowth, isFeatured: true },
  { key: 'support', icon: PartnerSupport, isFeatured: false },
  { key: 'marketing', icon: PartnerMarketing, isFeatured: false },
]

export const joinSteps: JoinStep[] = ['register', 'onboarding', 'partnering']

export const otherPartnershipOptions: PartnershipOption[] = [
  {
    key: 'licensing',
    url: LICENSING_SOLUTION_PATH,
    icon: PartnershipLicense,
  },
  { key: 'api', url: '/services', icon: PartnershipApi },
]

export const isPartnershipItemActive = (item: Pick<PartnershipOption, 'url'>, path: string): boolean =>
  path === item.url || path.startsWith(`${item.url}/`)
