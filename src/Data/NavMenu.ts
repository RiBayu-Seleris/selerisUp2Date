import AboutContact from '@/components/icons/AboutContact'
import AboutInnovation from '@/components/icons/AboutInnovation'
import PartnershipLicense from '@/components/icons/PartnershipLicense'
import {
  LICENSING_SOLUTION_PATH,
  PARTNERSHIP_ENABLED,
  apiServicesItem,
  partnerProgramItem,
  partnershipList,
} from '@/Data/PartnershipList'
import type { PartnershipMenuItem } from '@/Data/PartnershipList'
import { SolutionLists } from '@/Data/SolutionLists'
import type { SolutionItem } from '@/Data/SolutionLists'
import { technologyList } from '@/Data/TechnologyList'
import type { IconComponent } from '@/components/icons/iconTypes'
import { IS_PREVIEW_HOST } from '@/utils/previewHost'

export interface PlatformMenuItem {
  url: string
  name?: string
  key?: string
  icon: IconComponent
}

export const NEW_NAV_ENABLED = IS_PREVIEW_HOST

export const PLATFORM_LABEL_KEY = NEW_NAV_ENABLED ? 'nav.platform' : 'nav.technology'

const innovationItem = {
  url: '/about/innovation',
  key: 'innovation',
  icon: AboutInnovation,
}

export const platformList: PlatformMenuItem[] = NEW_NAV_ENABLED ? [...technologyList, innovationItem] : technologyList

export const solutionMenuList: SolutionItem[] = NEW_NAV_ENABLED
  ? SolutionLists.filter((solution) => solution.url !== LICENSING_SOLUTION_PATH)
  : SolutionLists

const licensingItem = {
  key: 'licensing',
  url: LICENSING_SOLUTION_PATH,
  icon: PartnershipLicense,
  isNew: false,
}

const contactItem = {
  key: 'contact',
  url: '/contact',
  icon: AboutContact,
  isNew: false,
}

export const PARTNERSHIP_MENU_ENABLED = NEW_NAV_ENABLED || PARTNERSHIP_ENABLED

export const partnershipMenuList: PartnershipMenuItem[] = NEW_NAV_ENABLED
  ? [apiServicesItem, licensingItem, ...(PARTNERSHIP_ENABLED ? [partnerProgramItem] : []), contactItem]
  : partnershipList
